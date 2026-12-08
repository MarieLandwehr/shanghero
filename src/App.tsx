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
  BookOpen,
  Sliders,
  Shuffle,
} from 'lucide-react';
import type {
  AppSettings,
  DailyQuestState,
  QuestId,
  ReviewRecord,
  StudyGrade,
  VillageStage,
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
import { ALL_OFFLINE_VIDEOS, prewarmOfflineVideos } from './engine/offlineMediaCache';
import { getVillageStageInfo, VillageScene } from './components/VillageScene';
import {
  QuestScene,
  type HamletClipId,
  type QuestVisualPhase,
} from './components/QuestScene';
import { FlashcardView } from './components/FlashcardView';
import { LibraryView } from './components/LibraryView';

type ScreenView = 'village' | 'library' | 'settings';

function bucketToHamletClip(bucket: number): HamletClipId | null {
  // bucket 1 (10%) -> step-2, bucket 2 (20%) -> step-3, ..., bucket 9 (90%) -> step-10
  if (bucket < 1 || bucket > 9) return null;
  return `step-${bucket + 1}` as HamletClipId;
}

function hamletClipToSettledBucket(clip: HamletClipId): number {
  if (clip === 'opening') return 0;
  if (clip === 'celebration') return 10;
  const stepNum = Number(clip.replace('step-', ''));
  return Math.max(0, stepNum - 1);
}

export function App() {
  const [loading, setLoading] = useState(true);
  const [cards, setCards] = useState<VocabCard[]>([]);
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [dailyQuest, setDailyQuest] = useState<DailyQuestState | null>(null);

  const [screen, setScreen] = useState<ScreenView>('village');
  const [inQuestView, setInQuestView] = useState(false);
  const [questPhase, setQuestPhase] = useState<QuestVisualPhase>('active');
  const [extraMode, setExtraMode] = useState(false);
  const [extraQueueIds, setExtraQueueIds] = useState<string[]>([]);

  // Quest 2 (Insect Village Festival) multi-step sequential video queue
  const [hamletQueue, setHamletQueue] = useState<HamletClipId[]>([]);
  const [hamletSettledBucket, setHamletSettledBucket] = useState(0);
  const [awaitingFinaleFade, setAwaitingFinaleFade] = useState(false);

  const [hitPulse, setHitPulse] = useState(0);
  const [missPulse, setMissPulse] = useState(0);
  const [milestoneBanner, setMilestoneBanner] = useState<string | null>(null);
  const [celebratingHome, setCelebratingHome] = useState(false);
  const [previewStage, setPreviewStage] = useState<VillageStage | null>(null);
  const [offlineCacheStatus, setOfflineCacheStatus] = useState({
    cached: 0,
    total: ALL_OFFLINE_VIDEOS.length,
  });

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
    setHamletSettledBucket(Math.min(9, quest.milestoneReached));
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAllState();
    // Quietly pre-cache all village & quest MP4s into Cache Storage for 100% offline Pixel play
    prewarmOfflineVideos((cached, total) => {
      setOfflineCacheStatus({ cached, total });
    });
  }, [loadAllState]);

  // Unlock seamless Web Audio soundscape on the user's very first interaction
  useEffect(() => {
    const onFirstTouch = () => {
      audioEngine.unlock();
    };
    window.addEventListener('pointerdown', onFirstTouch, { once: true });
    return () => window.removeEventListener('pointerdown', onFirstTouch);
  }, []);

  // Keep audio engine synced with settings
  useEffect(() => {
    audioEngine.configure({
      sfxEnabled: settings.sfxEnabled,
      ambienceEnabled: settings.ambienceEnabled,
      ttsRate: settings.ttsRate,
    });
  }, [settings.sfxEnabled, settings.ambienceEnabled, settings.ttsRate]);

  // Fallback timer for non-video quests' Arrival Cinematic (~2.9s)
  useEffect(() => {
    if (!inQuestView || questPhase !== 'arrival') return;
    if (dailyQuest?.questId === 'hamlet') return; // Video onEnded drives arrival for Quest 2!
    const timer = window.setTimeout(() => {
      handleArrivalEnded();
    }, 2900);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inQuestView, questPhase, dailyQuest?.questId]);

  const cardMap = useMemo(() => new Map(cards.map((c) => [c.id, c])), [cards]);
  const reviewMap = useMemo(() => new Map(reviews.map((r) => [r.cardId, r])), [reviews]);
  const allWordCards = useMemo(
    () => cards.filter((c): c is WordCard => c.type === 'word'),
    [cards]
  );

  const remainingDueCount = dailyQuest?.activeQueueIds.length ?? 0;
  const computedStage = computeVillageStage(remainingDueCount, settings);
  const villageStage: VillageStage = previewStage ?? computedStage;
  const stageInfo = getVillageStageInfo(villageStage);

  // Sync cohesive soundscape mood seamlessly to current screen & stage
  useEffect(() => {
    if (inQuestView) {
      if (questPhase === 'victory' || awaitingFinaleFade) {
        audioEngine.setSoundscapeMood('celebration');
      } else {
        audioEngine.setSoundscapeMood('quest');
      }
    } else if (celebratingHome && villageStage === 0) {
      audioEngine.setSoundscapeMood('celebration');
    } else {
      audioEngine.setSoundscapeMood(`village-${villageStage}` as const);
    }
  }, [inQuestView, questPhase, awaitingFinaleFade, celebratingHome, villageStage]);

  const updateSettings = async (patch: Partial<AppSettings>) => {
    const next: AppSettings = { ...settings, ...patch, id: 'main' };
    setSettings(next);
    await db.settings.put(next);
  };

  const handleArrivalEnded = async () => {
    if (dailyQuest && !dailyQuest.introSeen) {
      const updated = { ...dailyQuest, introSeen: true };
      setDailyQuest(updated);
      await db.dailyQuests.put(updated);
    }
    setQuestPhase('active');
    // For Quest 2 (Insect Village Festival), start the top screen with "Opening, nibbled village.mp4"
    if (dailyQuest?.questId === 'hamlet' && dailyQuest.completedCount === 0) {
      setHamletSettledBucket(0);
      setHamletQueue(['opening']);
    }
  };

  const handleBeginOrContinueQuest = () => {
    audioEngine.unlock();
    if (!dailyQuest || dailyQuest.activeQueueIds.length === 0) return;
    setExtraMode(false);
    setAwaitingFinaleFade(false);
    setInQuestView(true);

    if (!dailyQuest.introSeen) {
      setHamletQueue([]);
      setHamletSettledBucket(0);
      setQuestPhase('arrival');
      audioEngine.playQuestArrival();
    } else {
      // Mid-day resume: jump straight to exact paused frame!
      setHamletQueue([]);
      setHamletSettledBucket(Math.min(9, dailyQuest.milestoneReached));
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
    audioEngine.unlock();
    const unseen = cards.filter((c) => !reviewMap.has(c.id));
    const pool = unseen.length > 0 ? unseen : cards;
    const picked = shuffleArray(pool)
      .slice(0, 5)
      .map((c) => c.id);
    if (picked.length === 0) return;
    setExtraQueueIds(picked);
    setExtraMode(true);
    setAwaitingFinaleFade(false);
    setHamletQueue([]);
    setHamletSettledBucket(9);
    setQuestPhase('active');
    setInQuestView(true);
  };

  const handleHamletClipEnded = (finishedClip: HamletClipId) => {
    const settled = hamletClipToSettledBucket(finishedClip);
    if (finishedClip !== 'celebration') {
      setHamletSettledBucket(Math.min(9, settled));
    }

    setHamletQueue((prev) => {
      const rest = prev.slice(1);
      // Once the final Celebration.mp4 clip finishes at 100%, fade cleanly to full-screen Quest Finished!
      if (finishedClip === 'celebration' && rest.length === 0) {
        setAwaitingFinaleFade(false);
        setMilestoneBanner(null);
        setQuestPhase('victory');
      }
      return rest;
    });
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
    if (!currentCard || !dailyQuest || awaitingFinaleFade) return;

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

    // Extra Training mode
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

    // Passing grade! Compute exact crossed 10% buckets (supports <10 cards & approximations like 48.6% -> 51.3%)
    missedSet.delete(currentCard.id);
    const prevBucket = dailyQuest.milestoneReached;
    const nextCompleted = dailyQuest.completedCount + 1;
    const totalTarget = Math.max(dailyQuest.totalTarget, nextCompleted + rest.length);
    const isFinalCard = rest.length === 0;
    const newPct = isFinalCard ? 100 : (nextCompleted / totalTarget) * 100;
    const newBucket = isFinalCard ? 10 : Math.min(9, Math.floor(newPct / 10));

    setHitPulse((p) => p + 1);

    // Queue all newly crossed Hamlet video clips sequentially (e.g. 5 cards: 0%->20% queues step-2 then step-3!)
    const newlyQueuedClips: HamletClipId[] = [];
    if (dailyQuest.questId === 'hamlet') {
      const upperStepBucket = Math.min(9, newBucket);
      for (let b = prevBucket + 1; b <= upperStepBucket; b++) {
        const clip = bucketToHamletClip(b);
        if (clip) newlyQueuedClips.push(clip);
      }
      if (isFinalCard) {
        newlyQueuedClips.push('celebration');
      }
      if (newlyQueuedClips.length > 0) {
        setHamletQueue((prev) => {
          // If 'opening' was still playing when user already passed 10%, jump cleanly to the new restoration steps!
          const cleaned = prev.filter((c) => c !== 'opening');
          return [...cleaned, ...newlyQueuedClips];
        });
      }
    }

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
    } else if (newBucket > prevBucket) {
      audioEngine.playMilestone();
      const beatText = QUESTS[dailyQuest.questId].milestones[Math.min(9, newBucket - 1)];
      setMilestoneBanner(`${newBucket * 10}% — ${beatText}`);
      window.setTimeout(() => setMilestoneBanner(null), 3400);
    } else {
      audioEngine.playPassHit();
    }

    const updatedQuest: DailyQuestState = {
      ...dailyQuest,
      completedCount: nextCompleted,
      totalTarget,
      milestoneReached: Math.max(dailyQuest.milestoneReached, newBucket),
      activeQueueIds: rest,
      missedInRoundIds: Array.from(missedSet),
      victoryAchieved: isFinalCard,
    };

    setDailyQuest(updatedQuest);
    await db.dailyQuests.put(updatedQuest);

    if (isFinalCard) {
      if (dailyQuest.questId === 'hamlet') {
        // Let Step 10 (if crossed) + Celebration.mp4 play on top, then auto-fade to full-screen Quest Finished!
        setMilestoneBanner('100% — Celebration! The Insect Village Festival awakens!');
        setAwaitingFinaleFade(true);
      } else {
        setMilestoneBanner(null);
        setQuestPhase('victory');
      }
    }
  };

  const handleReturnToCelebration = async () => {
    if (dailyQuest) {
      const updated = { ...dailyQuest, celebrationSeen: true };
      setDailyQuest(updated);
      await db.dailyQuests.put(updated);
    }
    setInQuestView(false);
    setAwaitingFinaleFade(false);
    setHamletQueue([]);
    setPreviewStage(null);
    setCelebratingHome(true);
    setScreen('village');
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
          QUEST ARENA VIEW (Arrival Video -> Split Screen -> Victory Video)
         ========================================================= */}
      {inQuestView ? (
        <div style={{ position: 'relative', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {questPhase === 'active' && !awaitingFinaleFade && (
            <button
              onClick={() => {
                setInQuestView(false);
                setExtraMode(false);
                setHamletQueue([]);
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
            hamletQueue={hamletQueue}
            hamletSettledBucket={hamletSettledBucket}
            onHamletClipEnded={handleHamletClipEnded}
            onArrivalEnded={handleArrivalEnded}
            onContinueFromVictory={handleReturnToCelebration}
          />

          {questPhase === 'active' && currentCard && !awaitingFinaleFade && (
            <FlashcardView
              card={currentCard}
              allWordCards={allWordCards}
              settings={settings}
              missedEarlierInRound={missedEarlierInRound}
              intervals={intervals}
              onGrade={handleGrade}
            />
          )}

          {/* Warm scripture interlude while final Celebration.mp4 plays before fading to full-screen Quest Finished */}
          {questPhase === 'active' && awaitingFinaleFade && (
            <div
              className="scripture-desk"
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                textAlign: 'center',
                gap: '12px',
              }}
            >
              <div
                className="scripture-card"
                style={{
                  width: '100%',
                  padding: '26px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <Sparkles size={26} color="#9c660e" className="anim-aura" />
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700 }}>
                  All Scrolls Mastered!
                </div>
                <div style={{ fontSize: '14px', color: 'var(--ink-soft)', lineHeight: 1.5 }}>
                  Watch the Insect Village Festival come alive...
                </div>
                <button
                  onClick={() => {
                    setHamletQueue([]);
                    setAwaitingFinaleFade(false);
                    setMilestoneBanner(null);
                    setQuestPhase('victory');
                  }}
                  style={{
                    marginTop: '6px',
                    border: '1px solid rgba(118, 84, 38, 0.38)',
                    background: 'rgba(255, 248, 228, 0.65)',
                    color: 'var(--ink-soft)',
                    borderRadius: '10px',
                    padding: '7px 14px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Skip to Finale →
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* =========================================================
           MAIN VILLAGE HOME (NO BOTTOM MENU BAR!) / LIBRARY / SETTINGS
           ========================================================= */
        <>
          {screen === 'village' && (
            <div
              style={{
                position: 'relative',
                flex: 1,
                minHeight: 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '14px 14px 20px',
              }}
            >
              <VillageScene
                stage={villageStage}
                celebrating={celebratingHome || (villageStage === 0 && dailyQuest.completedCount > 0)}
                dueCount={remainingDueCount}
              />

              {/* Compact Top Header HUD (Library & Settings live cleanly up top—no bottom bar!) */}
              <header
                style={{
                  position: 'relative',
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div
                  className="glass-pill"
                  style={{
                    padding: '8px 13px',
                    borderRadius: '15px',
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
                  <div style={{ fontSize: '11px', opacity: 0.88, marginTop: '2px' }}>
                    {stageInfo.label}
                    {previewStage !== null ? ' (Preview)' : ''}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div
                    className="glass-pill"
                    style={{
                      padding: '7px 10px',
                      borderRadius: '13px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      color: '#ffd87a',
                    }}
                  >
                    <Flame size={14} color="#ffad4d" /> {settings.streakDays}
                  </div>

                  <button
                    className="glass-pill"
                    onClick={() => updateSettings({ sfxEnabled: !settings.sfxEnabled })}
                    aria-label="Toggle sound effects"
                    style={iconBtnStyle}
                  >
                    {settings.sfxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} opacity={0.55} />}
                  </button>

                  <button
                    className="glass-pill"
                    onClick={() => {
                      audioEngine.unlock();
                      updateSettings({ ambienceEnabled: !settings.ambienceEnabled });
                    }}
                    aria-label="Toggle forest ambience"
                    style={{
                      ...iconBtnStyle,
                      borderColor: settings.ambienceEnabled
                        ? 'rgba(110, 214, 184, 0.72)'
                        : undefined,
                    }}
                  >
                    <Wind
                      size={15}
                      color={settings.ambienceEnabled ? '#7be0c3' : '#f4eedf'}
                      opacity={settings.ambienceEnabled ? 1 : 0.55}
                    />
                  </button>

                  <button
                    className="glass-pill"
                    onClick={() => setScreen('library')}
                    aria-label="Open Spellbook Library"
                    style={iconBtnStyle}
                  >
                    <BookOpen size={15} />
                  </button>

                  <button
                    className="glass-pill"
                    onClick={() => setScreen('settings')}
                    aria-label="Open Settings"
                    style={iconBtnStyle}
                  >
                    <Sliders size={15} />
                  </button>
                </div>
              </header>

              {/* Clean Floating Quest Banner at the bottom of the full-bleed village video */}
              <div
                className="glass-pill"
                style={{
                  position: 'relative',
                  zIndex: 10,
                  padding: '15px 16px',
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ fontSize: '12.5px', color: 'rgba(247, 238, 216, 0.88)', lineHeight: 1.4 }}>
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
                          padding: '6px 9px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '11px',
                          fontWeight: 700,
                        }}
                      >
                        <Shuffle size={12} /> Swap
                      </button>
                    </div>

                    {dailyQuest.completedCount > 0 && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div
                          style={{
                            flex: 1,
                            height: '5px',
                            borderRadius: '999px',
                            background: 'rgba(255,255,255,0.16)',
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
                        : `Accept Quest (${remainingDueCount} cards)`}
                    </button>
                  </>
                ) : (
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
                      <Sparkles size={18} /> All Daily Scrolls Conquered!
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

          {screen !== 'village' && (
            <LibraryView
              mode={screen}
              cards={cards}
              reviews={reviews}
              settings={settings}
              offlineCacheStatus={offlineCacheStatus}
              previewStage={previewStage}
              onSetPreviewStage={setPreviewStage}
              onUpdateCacheStatus={setOfflineCacheStatus}
              onUpdateSettings={updateSettings}
              onRefresh={loadAllState}
              onBack={() => setScreen('village')}
            />
          )}
        </>
      )}
    </div>
  );
}

const iconBtnStyle: React.CSSProperties = {
  width: '35px',
  height: '35px',
  borderRadius: '12px',
  display: 'grid',
  placeItems: 'center',
  cursor: 'pointer',
};

export default App;
