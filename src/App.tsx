import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Flame,
  Volume2,
  VolumeX,
  Wind,
  Sparkles,
  Swords,
  Compass,
  Shuffle,
} from 'lucide-react';
import type {
  AppSettings,
  DailyQuestState,
  QuestId,
  ReviewRecord,
  StudyGrade,
  VocabCard,
  WordCard,
} from './types/shanghero';
import { db, DEFAULT_SETTINGS, initializeDatabase } from './db/database';
import {
  buildDailyQueue,
  computeVillageStage,
  createDailyQuestState,
  getIntervalPreviews,
  getTodayDateString,
  scheduleReview,
  shuffleArray,
} from './engine/fsrsEngine';
import { QUEST_ORDER, QUESTS } from './data/quests';
import { audioEngine } from './engine/audioEngine';
import { getVillageStageInfo, VillageScene } from './components/VillageScene';
import { QuestScene, type QuestVisualPhase } from './components/QuestScene';
import { FlashcardView } from './components/FlashcardView';
import { LibraryView } from './components/LibraryView';
import { BottomNav, type NavTab } from './components/BottomNav';

export function App() {
  const [loading, setLoading] = useState(true);
  const [cards, setCards] = useState<VocabCard[]>([]);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [dailyQuest, setDailyQuest] = useState<DailyQuestState | null>(null);

  const [tab, setTab] = useState<NavTab>('village');
  const [inQuestView, setInQuestView] = useState(false);
  const [questPhase, setQuestPhase] = useState<QuestVisualPhase>('active');
  const [extraMode, setExtraMode] = useState(false);
  const [extraQueueIds, setExtraQueueIds] = useState<string[]>([]);

  const [hitPulse, setHitPulse] = useState(0);
  const [missPulse, setMissPulse] = useState(0);
  const [milestoneBanner, setMilestoneBanner] = useState<string | null>(null);
  const [celebratingHome, setCelebratingHome] = useState(false);

  const loadAllState = useCallback(async () => {
    await initializeDatabase();
    const [allCards, allReviews, savedSettings] = await Promise.all([
      db.cards.toArray(),
      db.reviews.toArray(),
      db.settings.get('main'),
    ]);

    const activeSettings = savedSettings ?? DEFAULT_SETTINGS;
    const today = getTodayDateString();
    let quest = await db.dailyQuests.get(today);

    const validCardIds = new Set(allCards.map((c) => c.id));

    if (!quest) {
      const { combinedQueueIds } = buildDailyQueue(allCards, allReviews, activeSettings);
      quest = createDailyQuestState(today, combinedQueueIds, activeSettings.lastQuestId);
      await db.dailyQuests.put(quest);
    } else {
      // Remove any deleted cards from saved active queue
      const cleanedQueue = quest.activeQueueIds.filter((id) => validCardIds.has(id));
      if (cleanedQueue.length !== quest.activeQueueIds.length) {
        quest = {
          ...quest,
          activeQueueIds: cleanedQueue,
          totalTarget: Math.max(quest.completedCount + cleanedQueue.length, 1),
          victoryAchieved: cleanedQueue.length === 0,
        };
        await db.dailyQuests.put(quest);
      }
    }

    setCards(allCards);
    setReviews(allReviews);
    setSettings(activeSettings);
    setDailyQuest(quest);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAllState();
  }, [loadAllState]);

  // Keep audio engine synced with settings
  useEffect(() => {
    audioEngine.configure({
      sfxEnabled: settings.sfxEnabled,
      ambienceEnabled: settings.ambienceEnabled,
      ttsRate: settings.ttsRate,
    });
  }, [settings.sfxEnabled, settings.ambienceEnabled, settings.ttsRate]);

  // Automatic smooth morph after full-screen Arrival Cinematic (~2.9s)
  useEffect(() => {
    if (!inQuestView || questPhase !== 'arrival') return;
    const timer = window.setTimeout(() => {
      finishArrivalIntro();
    }, 2900);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inQuestView, questPhase]);

  const cardMap = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);
  const reviewMap = useMemo(() => new Map(reviews.map((r) => [r.cardId, r])), [reviews]);
  const allWordCards = useMemo(
    () => cards.filter((c): c is WordCard => c.type === 'word'),
    [cards]
  );

  const remainingDueCount = dailyQuest?.activeQueueIds.length ?? 0;
  const villageStage = computeVillageStage(remainingDueCount, settings);
  const stageInfo = getVillageStageInfo(villageStage);

  const updateSettings = async (patch: Partial<AppSettings>) => {
    const next: AppSettings = { ...settings, ...patch, id: 'main' };
    setSettings(next);
    await db.settings.put(next);
  };

  const finishArrivalIntro = async () => {
    if (dailyQuest && !dailyQuest.introSeen) {
      const updated = { ...dailyQuest, introSeen: true };
      setDailyQuest(updated);
      await db.dailyQuests.put(updated);
    }
    setQuestPhase('active');
  };

  const handleBeginOrContinueQuest = () => {
    if (!dailyQuest || dailyQuest.activeQueueIds.length === 0) return;
    setExtraMode(false);
    setInQuestView(true);
    if (!dailyQuest.introSeen) {
      setQuestPhase('arrival');
      audioEngine.playQuestArrival();
    } else {
      setQuestPhase('active');
    }
  };

  const handleCycleQuestScenario = async () => {
    if (!dailyQuest) return;
    const idx = QUEST_ORDER.indexOf(dailyQuest.questId);
    const nextId: QuestId = QUEST_ORDER[(idx + 1) % QUEST_ORDER.length];
    const updated: DailyQuestState = {
      ...dailyQuest,
      questId: nextId,
      introSeen: false,
    };
    setDailyQuest(updated);
    await db.dailyQuests.put(updated);
  };

  const handleStartExtraTraining = () => {
    // Pull 5 unseen cards (or lowest-stability cards if all seen) without disturbing sunny sanctuary!
    const unseen = cards.filter((c) => !reviewMap.has(c.id));
    const pool = unseen.length > 0 ? unseen : cards;
    const picked = shuffleArray(pool)
      .slice(0, 5)
      .map((c) => c.id);
    if (picked.length === 0) return;
    setExtraQueueIds(picked);
    setExtraMode(true);
    setQuestPhase('active');
    setInQuestView(true);
  };

  const activeQueue = extraMode ? extraQueueIds : dailyQuest?.activeQueueIds ?? [];
  const currentCardId = activeQueue[0];
  const currentCard = currentCardId ? cardMap.get(currentCardId) : undefined;
  const currentReview = currentCardId ? reviewMap.get(currentCardId) : undefined;
  const missedEarlierInRound = Boolean(
    currentCardId && dailyQuest?.missedInRoundIds.includes(currentCardId)
  );

  const intervals = useMemo(
    () => getIntervalPreviews(currentReview, missedEarlierInRound),
    [currentReview, missedEarlierInRound]
  );

  const handleGrade = async (grade: StudyGrade) => {
    if (!currentCard || !dailyQuest) return;

    const { updatedRecord, requeueInSession } = scheduleReview(
      currentCard.id,
      currentReview,
      grade,
      missedEarlierInRound
    );

    await db.reviews.put(updatedRecord);
    setReviews((prev) => {
      const next = prev.filter((r) => r.cardId !== updatedRecord.cardId);
      next.push(updatedRecord);
      return next;
    });

    // Extra Training mode (post-victory bonus practice)
    if (extraMode) {
      const rest = extraQueueIds.slice(1);
      if (requeueInSession) {
        audioEngine.playAgainMiss();
        setMissPulse((p) => p + 1);
        const insertAt = Math.min(rest.length, 2);
        rest.splice(insertAt, 0, currentCard.id);
        setExtraQueueIds(rest);
      } else {
        audioEngine.playPassHit();
        setHitPulse((p) => p + 1);
        setExtraQueueIds(rest);
        if (rest.length === 0) {
          const updatedQuest = {
            ...dailyQuest,
            extraCardsCompleted: dailyQuest.extraCardsCompleted + 5,
          };
          setDailyQuest(updatedQuest);
          await db.dailyQuests.put(updatedQuest);
          setInQuestView(false);
          setExtraMode(false);
          setCelebratingHome(true);
        }
      }
      return;
    }

    // Standard Daily Quest flow
    const rest = dailyQuest.activeQueueIds.slice(1);
    const missedSet = new Set(dailyQuest.missedInRoundIds);

    if (requeueInSession) {
      audioEngine.playAgainMiss();
      setMissPulse((p) => p + 1);
      missedSet.add(currentCard.id);
      // Re-insert 3–4 cards later (or at end if fewer cards remain)
      const insertAt = Math.min(rest.length, 3);
      rest.splice(insertAt, 0, currentCard.id);

      const updatedQuest: DailyQuestState = {
        ...dailyQuest,
        activeQueueIds: rest,
        missedInRoundIds: Array.from(missedSet),
      };
      setDailyQuest(updatedQuest);
      await db.dailyQuests.put(updatedQuest);
      return;
    }

    // Passing grade! Advance quest progress & check 10% milestones!
    missedSet.delete(currentCard.id);
    const nextCompleted = dailyQuest.completedCount + 1;
    const totalTarget = Math.max(dailyQuest.totalTarget, nextCompleted + rest.length);
    const isFinalCard = rest.length === 0;
    const pct = isFinalCard ? 100 : (nextCompleted / totalTarget) * 100;
    const nextMilestone = isFinalCard ? 10 : Math.min(9, Math.floor(pct / 10));

    setHitPulse((p) => p + 1);

    if (isFinalCard) {
      audioEngine.playVictoryFanfare();
      const today = getTodayDateString();
      const yesterday = getTodayDateString(new Date(Date.now() - 86400000));
      const newStreak =
        settings.lastCompletedDate === today
          ? settings.streakDays
          : settings.lastCompletedDate === yesterday
            ? settings.streakDays + 1
            : 1;

      await updateSettings({
        lastQuestId: dailyQuest.questId,
        streakDays: newStreak,
        lastCompletedDate: today,
        totalQuestsCompleted: settings.totalQuestsCompleted + 1,
      });
    } else if (nextMilestone > dailyQuest.milestoneReached) {
      audioEngine.playMilestone();
      const beatText = QUESTS[dailyQuest.questId].milestones[nextMilestone - 1];
      setMilestoneBanner(`${nextMilestone * 10}% — ${beatText}`);
      window.setTimeout(() => setMilestoneBanner(null), 3400);
    } else {
      audioEngine.playPassHit();
    }

    const updatedQuest: DailyQuestState = {
      ...dailyQuest,
      completedCount: nextCompleted,
      totalTarget,
      milestoneReached: Math.max(dailyQuest.milestoneReached, nextMilestone),
      activeQueueIds: rest,
      missedInRoundIds: Array.from(missedSet),
      victoryAchieved: isFinalCard,
    };

    setDailyQuest(updatedQuest);
    await db.dailyQuests.put(updatedQuest);

    if (isFinalCard) {
      setMilestoneBanner(null);
      setQuestPhase('victory');
    }
  };

  const handleReturnToCelebration = async () => {
    if (dailyQuest) {
      const updated = { ...dailyQuest, celebrationSeen: true };
      setDailyQuest(updated);
      await db.dailyQuests.put(updated);
    }
    setInQuestView(false);
    setCelebratingHome(true);
    setTab('village');
  };

  if (loading || !dailyQuest) {
    return (
      <div
        className="app-shell"
        style={{ alignItems: 'center', justifyContent: 'center', gap: '12px' }}
      >
        <Sparkles size={28} color="#f6ce6b" className="anim-aura" />
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', color: '#f6e7c4' }}>
          Entering ShangHero...
        </div>
      </div>
    );
  }

  const questDef = QUESTS[dailyQuest.questId];
  const questProgressPct = extraMode
    ? ((5 - extraQueueIds.length) / 5) * 100
    : dailyQuest.victoryAchieved
      ? 100
      : dailyQuest.totalTarget > 0
        ? (dailyQuest.completedCount / dailyQuest.totalTarget) * 100
        : 100;

  const questMilestone = extraMode
    ? 10
    : dailyQuest.victoryAchieved
      ? 10
      : dailyQuest.milestoneReached;

  return (
    <div className="app-shell">
      {/* =========================================================
          QUEST ARENA VIEW (Arrival Cinematic -> Split -> Victory)
         ========================================================= */}
      {inQuestView ? (
        <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {questPhase === 'active' && (
            <button
              onClick={() => {
                setInQuestView(false);
                setExtraMode(false);
              }}
              className="glass-pill"
              aria-label="Back to Village"
              style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                zIndex: 30,
                width: '36px',
                height: '36px',
                borderRadius: '12px',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={18} />
            </button>
          )}

          <QuestScene
            questId={dailyQuest.questId}
            phase={questPhase}
            progressPct={questProgressPct}
            milestone={questMilestone}
            hitPulse={hitPulse}
            missPulse={missPulse}
            milestoneBanner={extraMode ? 'Extra Training — Keep sharpening your Mandarin!' : milestoneBanner}
            remainingCards={activeQueue.length}
            onSkipArrival={finishArrivalIntro}
            onContinueFromVictory={handleReturnToCelebration}
          />

          {questPhase === 'active' && currentCard && (
            <FlashcardView
              card={currentCard}
              allWordCards={allWordCards}
              settings={settings}
              missedEarlierInRound={missedEarlierInRound}
              intervals={intervals}
              onGrade={handleGrade}
            />
          )}
        </div>
      ) : (
        /* =========================================================
           MAIN TABBED APP (Village / Library / Settings)
           ========================================================= */
        <>
          {tab === 'village' && (
            <div
              style={{
                position: 'relative',
                flex: 1,
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '14px 14px 86px',
              }}
            >
              <VillageScene
                stage={villageStage}
                celebrating={celebratingHome || (villageStage === 0 && dailyQuest.completedCount > 0)}
                dueCount={remainingDueCount}
              />

              {/* Top Village Header HUD */}
              <header
                style={{
                  position: 'relative',
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div
                  className="glass-pill"
                  style={{
                    padding: '9px 13px',
                    borderRadius: '16px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#ffeaad',
                      lineHeight: 1.1,
                    }}
                  >
                    ShangHero
                  </div>
                  <div style={{ fontSize: '11.5px', opacity: 0.86, marginTop: '2px' }}>
                    {stageInfo.label}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div
                    className="glass-pill"
                    style={{
                      padding: '7px 11px',
                      borderRadius: '14px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '13px',
                      fontWeight: 800,
                      color: '#ffd87a',
                    }}
                  >
                    <Flame size={15} color="#ffad4d" /> {settings.streakDays}
                  </div>

                  <button
                    className="glass-pill"
                    onClick={() => updateSettings({ sfxEnabled: !settings.sfxEnabled })}
                    aria-label="Toggle sound effects"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '13px',
                      display: 'grid',
                      placeItems: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    {settings.sfxEnabled ? <Volume2 size={16} /> : <VolumeX size={16} opacity={0.55} />}
                  </button>

                  <button
                    className="glass-pill"
                    onClick={() => updateSettings({ ambienceEnabled: !settings.ambienceEnabled })}
                    aria-label="Toggle forest ambience"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '13px',
                      display: 'grid',
                      placeItems: 'center',
                      cursor: 'pointer',
                      borderColor: settings.ambienceEnabled
                        ? 'rgba(110, 214, 184, 0.7)'
                        : undefined,
                    }}
                  >
                    <Wind
                      size={16}
                      color={settings.ambienceEnabled ? '#7be0c3' : '#f4eedf'}
                      opacity={settings.ambienceEnabled ? 1 : 0.55}
                    />
                  </button>
                </div>
              </header>

              {/* Bottom Storybook Quest Banner */}
              <div
                className="glass-pill"
                style={{
                  position: 'relative',
                  zIndex: 10,
                  padding: '16px',
                  borderRadius: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '11px',
                }}
              >
                <div style={{ fontSize: '12.5px', color: 'rgba(247, 238, 216, 0.86)', lineHeight: 1.4 }}>
                  {villageStage === 0 && dailyQuest.completedCount > 0
                    ? questDef.celebrationNote
                    : stageInfo.moodLine}
                </div>

                {remainingDueCount > 0 ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 800,
                            letterSpacing: '0.12em',
                            color: '#f6ce6b',
                            textTransform: 'uppercase',
                          }}
                        >
                          Today’s Quest · {questDef.subtitle}
                        </div>
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '19px',
                            fontWeight: 700,
                            color: '#fff8e7',
                            marginTop: '2px',
                          }}
                        >
                          {questDef.title}
                        </div>
                      </div>

                      <button
                        className="btn-subtle"
                        onClick={handleCycleQuestScenario}
                        title="Switch quest scenario"
                        style={{
                          padding: '7px 9px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '11px',
                          fontWeight: 700,
                        }}
                      >
                        <Shuffle size={13} /> Swap
                      </button>
                    </div>

                    {/* Progress preview if user paused mid-day */}
                    {dailyQuest.completedCount > 0 && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div
                          style={{
                            flex: 1,
                            height: '6px',
                            borderRadius: '999px',
                            background: 'rgba(255,255,255,0.14)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              height: '100%',
                              width: `${questProgressPct}%`,
                              background: 'linear-gradient(90deg, #7be0c3, #f6ce6b)',
                            }}
                          />
                        </div>
                        <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#f6ce6b' }}>
                          {Math.round(questProgressPct)}%
                        </span>
                      </div>
                    )}

                    <button
                      className="btn-hero"
                      onClick={handleBeginOrContinueQuest}
                      style={{
                        width: '100%',
                        padding: '14px',
                        fontSize: '15.5px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                      }}
                    >
                      <Swords size={18} />
                      {dailyQuest.completedCount > 0
                        ? `Continue Quest (${remainingDueCount} cards left)`
                        : `Begin Quest (${remainingDueCount} cards)`}
                    </button>
                  </>
                ) : (
                  /* Stage 0: Sunlit Sanctuary Complete! */
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: '#ffe89c',
                        fontFamily: 'var(--font-display)',
                        fontSize: '18px',
                        fontWeight: 700,
                      }}
                    >
                      <Sparkles size={18} /> All Daily Cards Conquered!
                    </div>

                    <button
                      className="btn-subtle"
                      onClick={handleStartExtraTraining}
                      style={{
                        width: '100%',
                        padding: '12px',
                        fontSize: '14px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '7px',
                        background: 'rgba(246, 206, 107, 0.16)',
                        borderColor: 'rgba(246, 206, 107, 0.45)',
                        color: '#ffefbf',
                      }}
                    >
                      <Compass size={16} /> Extra Training (+5 Bonus Cards)
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab !== 'village' && (
            <LibraryView
              mode={tab}
              cards={cards}
              reviews={reviews}
              settings={settings}
              onUpdateSettings={updateSettings}
              onRefresh={loadAllState}
            />
          )}

          <BottomNav active={tab} onChange={setTab} />
        </>
      )}
    </div>
  );
}

export default App;
