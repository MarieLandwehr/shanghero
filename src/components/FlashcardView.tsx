import React, { useMemo, useState } from 'react';
import {
  Volume2,
  Turtle,
  Eye,
  Sparkles,
  BookOpen,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import type {
  AppSettings,
  CharacterPart,
  PhraseCard,
  StudyGrade,
  VocabCard,
  WordCard,
} from '../types/shanghero';
import {
  detectSyllableTone,
  getToneColorClass,
  isChineseChar,
  tokenizePinyin,
} from '../engine/pinyinUtils';
import { CHARACTER_FALLBACKS } from '../data/characterFallbacks';
import { audioEngine } from '../engine/audioEngine';
import { CharacterPopover } from './CharacterPopover';

interface FlashcardViewProps {
  card: VocabCard;
  allWordCards: WordCard[];
  settings: AppSettings;
  missedEarlierInRound: boolean;
  intervals: Record<StudyGrade, string>;
  onGrade: (grade: StudyGrade) => void;
}

const TonePinyin: React.FC<{ pinyin: string; enabled: boolean; size?: number }> = ({
  pinyin,
  enabled,
  size = 16,
}) => {
  const tokens = useMemo(() => tokenizePinyin(pinyin), [pinyin]);
  return (
    <span style={{ fontSize: `${size}px`, fontWeight: 700, letterSpacing: '0.01em' }}>
      {tokens.map((t, i) => (
        <span key={i} className={t.isWord ? getToneColorClass(t.tone, enabled) : ''}>
          {t.text}
        </span>
      ))}
    </span>
  );
};

export const FlashcardView: React.FC<FlashcardViewProps> = ({
  card,
  allWordCards,
  settings,
  missedEarlierInRound,
  intervals,
  onGrade,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [selectedChar, setSelectedChar] = useState<CharacterPart | null>(null);

  // Reset local card UI state whenever card changes
  React.useEffect(() => {
    setFlipped(false);
    setShowHint(false);
    setSelectedChar(null);
  }, [card.id]);

  const wordLibraryLookup = useMemo(() => {
    const map = new Map<string, CharacterPart>();
    for (const wc of allWordCards) {
      for (const ch of wc.characters) {
        if (!map.has(ch.char)) map.set(ch.char, ch);
      }
    }
    return map;
  }, [allWordCards]);

  const inspectCharacter = (char: string) => {
    if (!isChineseChar(char)) return;
    // 1. Check current card's curated characters / breakdown
    if (card.type === 'word') {
      const match = card.characters.find((c) => c.char === char);
      if (match) {
        const fb = CHARACTER_FALLBACKS[char];
        setSelectedChar({
          ...match,
          radicals: match.radicals && match.radicals.length > 0 ? match.radicals : fb?.radicals,
          story: match.story || fb?.story,
        });
        return;
      }
    } else {
      const bMatch = card.breakdown.find((b) => b.hanzi === char);
      if (bMatch) {
        const fb = CHARACTER_FALLBACKS[char] ?? wordLibraryLookup.get(char);
        setSelectedChar({
          char,
          pinyin: bMatch.pinyin,
          meaning: bMatch.meaning,
          radicals: fb?.radicals,
          story: fb?.story,
        });
        return;
      }
    }

    // 2. Check user's word library
    const fromLib = wordLibraryLookup.get(char);
    if (fromLib) {
      setSelectedChar(fromLib);
      return;
    }

    // 3. Offline fallback dataset
    const fallback = CHARACTER_FALLBACKS[char];
    if (fallback) {
      setSelectedChar(fallback);
      return;
    }

    // 4. Graceful minimal fallback
    setSelectedChar({
      char,
      pinyin: '',
      meaning: 'Tap Listen to hear pronunciation. You can add custom component notes in Library.',
    });
  };

  const handleFlip = () => {
    audioEngine.playCardFlip();
    setFlipped(true);
    // Speak Chinese automatically when revealing back for natural tone reinforcement
    const chineseText = card.type === 'word' ? card.hanzi : card.chinese;
    if (settings.sfxEnabled) {
      window.setTimeout(() => audioEngine.speakChinese(chineseText), 140);
    }
  };

  const renderClickableHanzi = (
    text: string,
    pinyinString: string,
    fontSize: number
  ) => {
    const syllables = tokenizePinyin(pinyinString).filter((t) => t.isWord);
    let sylIdx = 0;

    return (
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '4px',
        }}
      >
        {Array.from(text).map((ch, idx) => {
          if (!isChineseChar(ch)) {
            return (
              <span
                key={idx}
                style={{
                  fontFamily: 'var(--font-zh)',
                  fontSize: `${fontSize}px`,
                  fontWeight: 700,
                  color: 'var(--ink)',
                  alignSelf: 'center',
                }}
              >
                {ch}
              </span>
            );
          }

          const tone = syllables[sylIdx]
            ? syllables[sylIdx].tone
            : detectSyllableTone(
                card.type === 'word'
                  ? card.characters.find((c) => c.char === ch)?.pinyin ?? ''
                  : ''
              );
          sylIdx++;

          return (
            <button
              key={idx}
              onClick={() => inspectCharacter(ch)}
              title={`Inspect ${ch}`}
              className={getToneColorClass(tone, settings.showToneColors)}
              style={{
                fontFamily: 'var(--font-zh)',
                fontSize: `${fontSize}px`,
                fontWeight: 700,
                background: 'rgba(168, 134, 72, 0.11)',
                border: '1px dashed rgba(168, 134, 72, 0.45)',
                borderRadius: '12px',
                padding: '2px 8px',
                cursor: 'pointer',
                lineHeight: 1.25,
                transition: 'transform 0.12s ease, background 0.12s ease',
              }}
            >
              {ch}
            </button>
          );
        })}
      </div>
    );
  };

  const isPhraseZhFront = card.type === 'phrase' && settings.phraseDirection === 'zh-to-en';
  const chinesePromptText = card.type === 'word' ? card.hanzi : card.chinese;

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        padding: '10px 14px 14px',
        gap: '10px',
      }}
    >
      {/* Main Storybook Parchment Card */}
      <div
        className="parchment-card scroll-area"
        style={{
          flex: 1,
          minHeight: 0,
          padding: '16px 18px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Meta Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <span
            style={{
              fontSize: '10.5px',
              fontWeight: 800,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              padding: '3px 9px',
              borderRadius: '999px',
              background:
                card.type === 'word'
                  ? 'rgba(42, 120, 82, 0.14)'
                  : 'rgba(45, 92, 143, 0.14)',
              color: card.type === 'word' ? '#236443' : '#26507d',
            }}
          >
            {card.type === 'word' ? 'Character / Word' : 'Phrase'}
          </span>

          {missedEarlierInRound && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                fontWeight: 800,
                padding: '3px 9px',
                borderRadius: '999px',
                background: 'rgba(184, 68, 55, 0.14)',
                color: '#a3362a',
              }}
            >
              <RotateCcw size={11} /> Retry Round
            </span>
          )}
        </div>

        {/* FRONT STATE */}
        {!flipped ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '12px',
              padding: '8px 4px',
            }}
          >
            {card.type === 'word' ? (
              <>
                <div
                  style={{
                    fontFamily: 'var(--font-zh)',
                    fontSize: card.hanzi.length > 2 ? '46px' : '64px',
                    fontWeight: 700,
                    color: 'var(--ink)',
                    lineHeight: 1.15,
                  }}
                >
                  {card.hanzi}
                </div>
                {showHint && (
                  <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={20} />
                )}
              </>
            ) : isPhraseZhFront ? (
              <>
                <div
                  style={{
                    fontFamily: 'var(--font-zh)',
                    fontSize: '30px',
                    fontWeight: 700,
                    color: 'var(--ink)',
                    lineHeight: 1.35,
                  }}
                >
                  {card.chinese}
                </div>
                {showHint && (
                  <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={17} />
                )}
              </>
            ) : (
              <>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--ink-soft)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                  }}
                >
                  Recall in Mandarin
                </div>
                <div
                  style={{
                    fontSize: '25px',
                    fontWeight: 800,
                    color: 'var(--ink)',
                    lineHeight: 1.32,
                  }}
                >
                  {card.english}
                </div>
                {showHint && (
                  <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={17} />
                )}
              </>
            )}

            {/* Front Helper Controls (Pinyin Hint + Mandarin Audio) */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
              <button
                onClick={() => setShowHint((v) => !v)}
                style={{
                  border: '1px solid rgba(138, 108, 56, 0.35)',
                  background: 'rgba(255, 255, 255, 0.72)',
                  color: 'var(--ink-soft)',
                  borderRadius: '12px',
                  padding: '7px 12px',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  cursor: 'pointer',
                }}
              >
                <Eye size={14} /> {showHint ? 'Hide Pinyin' : 'Pinyin Hint'}
              </button>

              {(card.type === 'word' || isPhraseZhFront) && (
                <>
                  <button
                    onClick={() => audioEngine.speakChinese(chinesePromptText, false)}
                    style={{
                      border: '1px solid rgba(42, 120, 82, 0.3)',
                      background: 'rgba(42, 120, 82, 0.1)',
                      color: '#1e5c3d',
                      borderRadius: '12px',
                      padding: '7px 12px',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      cursor: 'pointer',
                    }}
                  >
                    <Volume2 size={14} /> Listen
                  </button>
                  <button
                    onClick={() => audioEngine.speakChinese(chinesePromptText, true)}
                    aria-label="Slow Mandarin audio"
                    style={{
                      border: '1px solid rgba(42, 120, 82, 0.3)',
                      background: 'rgba(42, 120, 82, 0.08)',
                      color: '#1e5c3d',
                      borderRadius: '12px',
                      padding: '7px 10px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                  >
                    <Turtle size={15} />
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          /* BACK STATE */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {card.type === 'word' ? (
              <WordBackContent
                card={card}
                settings={settings}
                renderClickableHanzi={renderClickableHanzi}
                onInspectChar={inspectCharacter}
              />
            ) : (
              <PhraseBackContent
                card={card}
                settings={settings}
                renderClickableHanzi={renderClickableHanzi}
                onInspectChar={inspectCharacter}
              />
            )}
          </div>
        )}
      </div>

      {/* Bottom Action Bar: Flip OR 4 FSRS Buttons */}
      {!flipped ? (
        <button
          onClick={handleFlip}
          className="btn-hero"
          style={{ width: '100%', padding: '15px', fontSize: '16px', letterSpacing: '0.02em' }}
        >
          Reveal Answer
        </button>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '8px',
          }}
        >
          {(
            [
              { grade: 'again', label: 'Again', cls: 'grade-again' },
              { grade: 'hard', label: 'Hard', cls: 'grade-hard' },
              { grade: 'good', label: 'Good', cls: 'grade-good' },
              { grade: 'easy', label: 'Easy', cls: 'grade-easy' },
            ] as const
          ).map((b) => (
            <button
              key={b.grade}
              onClick={() => onGrade(b.grade)}
              className={`grade-btn ${b.cls}`}
            >
              <span style={{ fontSize: '13.5px' }}>{b.label}</span>
              <span style={{ fontSize: '10.5px', opacity: 0.82 }}>{intervals[b.grade]}</span>
            </button>
          ))}
        </div>
      )}

      <CharacterPopover
        part={selectedChar}
        showToneColors={settings.showToneColors}
        onClose={() => setSelectedChar(null)}
      />
    </div>
  );
};

const WordBackContent: React.FC<{
  card: WordCard;
  settings: AppSettings;
  renderClickableHanzi: (t: string, p: string, s: number) => React.ReactNode;
  onInspectChar: (ch: string) => void;
}> = ({ card, settings, renderClickableHanzi, onInspectChar }) => (
  <>
    <div style={{ textAlign: 'center' }}>
      {renderClickableHanzi(card.hanzi, card.pinyin, card.hanzi.length > 2 ? 36 : 46)}
      <div
        style={{
          fontSize: '10.5px',
          color: 'var(--ink-soft)',
          marginTop: '4px',
        }}
      >
        Tap any character to inspect its components
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginTop: '8px',
        }}
      >
        <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={18} />
        <button
          onClick={() => audioEngine.speakChinese(card.hanzi, false)}
          style={{
            border: 'none',
            background: 'rgba(42, 120, 82, 0.14)',
            color: '#1e5c3d',
            borderRadius: '9px',
            padding: '4px 8px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <Volume2 size={14} />
        </button>
        <button
          onClick={() => audioEngine.speakChinese(card.hanzi, true)}
          style={{
            border: 'none',
            background: 'rgba(42, 120, 82, 0.1)',
            color: '#1e5c3d',
            borderRadius: '9px',
            padding: '4px 7px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <Turtle size={14} />
        </button>
      </div>

      <div
        style={{
          fontSize: '20px',
          fontWeight: 800,
          color: 'var(--ink)',
          marginTop: '5px',
        }}
      >
        {card.meaning}
      </div>
    </div>

    {/* Character quick-chips */}
    {card.characters.length > 0 && (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
        {card.characters.map((ch, i) => (
          <button
            key={i}
            onClick={() => onInspectChar(ch.char)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 10px',
              borderRadius: '11px',
              background: 'rgba(255, 255, 255, 0.72)',
              border: '1px solid rgba(168, 134, 72, 0.35)',
              cursor: 'pointer',
              fontSize: '12.5px',
              color: 'var(--ink)',
            }}
          >
            <strong style={{ fontFamily: 'var(--font-zh)', fontSize: '15px' }}>{ch.char}</strong>
            <span style={{ color: 'var(--ink-soft)' }}>{ch.meaning}</span>
          </button>
        ))}
      </div>
    )}

    {/* Memory Story */}
    {card.story && (
      <div
        style={{
          padding: '10px 12px',
          borderRadius: '13px',
          background: 'rgba(217, 164, 65, 0.14)',
          border: '1px solid rgba(217, 164, 65, 0.3)',
          fontSize: '13px',
          lineHeight: 1.45,
          display: 'flex',
          gap: '8px',
        }}
      >
        <Sparkles size={15} color="#9e6d14" style={{ marginTop: '2px', flexShrink: 0 }} />
        <span>{card.story}</span>
      </div>
    )}

    {/* Compound & Example Sentence */}
    {card.compound && (
      <div
        style={{
          padding: '9px 12px',
          borderRadius: '12px',
          background: 'rgba(255, 255, 255, 0.65)',
          border: '1px solid rgba(168, 134, 72, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <div>
          <div style={{ fontSize: '10px', fontWeight: 800, color: 'var(--ink-soft)', textTransform: 'uppercase' }}>
            Compound Word
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, fontFamily: 'var(--font-zh)' }}>
            {card.compound.hanzi}{' '}
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--ink-soft)' }}>
              ({card.compound.pinyin}) — {card.compound.meaning}
            </span>
          </div>
        </div>
        <button
          onClick={() => audioEngine.speakChinese(card.compound!.hanzi)}
          style={{
            border: 'none',
            background: 'rgba(42, 120, 82, 0.12)',
            color: '#1e5c3d',
            borderRadius: '9px',
            padding: '6px',
            cursor: 'pointer',
          }}
        >
          <Volume2 size={14} />
        </button>
      </div>
    )}

    {card.example && (
      <div
        style={{
          padding: '10px 12px',
          borderRadius: '12px',
          background: 'rgba(255, 255, 255, 0.65)',
          border: '1px solid rgba(168, 134, 72, 0.25)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '4px',
          }}
        >
          <span style={{ fontSize: '10px', fontWeight: 800, color: 'var(--ink-soft)', textTransform: 'uppercase' }}>
            Example Sentence
          </span>
          <button
            onClick={() => audioEngine.speakChinese(card.example!.hanzi)}
            style={{
              border: 'none',
              background: 'rgba(42, 120, 82, 0.12)',
              color: '#1e5c3d',
              borderRadius: '8px',
              padding: '3px 7px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11px',
              fontWeight: 700,
            }}
          >
            <Volume2 size={12} /> Play
          </button>
        </div>
        <div style={{ fontFamily: 'var(--font-zh)', fontSize: '16px', fontWeight: 700 }}>
          {card.example.hanzi}
        </div>
        <div style={{ marginTop: '2px' }}>
          <TonePinyin pinyin={card.example.pinyin} enabled={settings.showToneColors} size={12.5} />
        </div>
        <div style={{ fontSize: '13px', color: 'var(--ink-soft)', marginTop: '2px' }}>
          {card.example.english}
        </div>
      </div>
    )}

    {card.note && (
      <div
        style={{
          fontSize: '12.5px',
          color: 'var(--ink-soft)',
          display: 'flex',
          gap: '6px',
          alignItems: 'flex-start',
        }}
      >
        <BookOpen size={14} style={{ marginTop: '2px', flexShrink: 0 }} />
        <span>{card.note}</span>
      </div>
    )}
  </>
);

const PhraseBackContent: React.FC<{
  card: PhraseCard;
  settings: AppSettings;
  renderClickableHanzi: (t: string, p: string, s: number) => React.ReactNode;
  onInspectChar: (ch: string) => void;
}> = ({ card, settings, renderClickableHanzi, onInspectChar }) => (
  <>
    <div style={{ textAlign: 'center' }}>
      {renderClickableHanzi(card.chinese, card.pinyin, 27)}
      <div style={{ fontSize: '10.5px', color: 'var(--ink-soft)', marginTop: '4px' }}>
        Tap any character to inspect its components
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '7px',
          marginTop: '7px',
        }}
      >
        <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={15.5} />
        <button
          onClick={() => audioEngine.speakChinese(card.chinese, false)}
          style={{
            border: 'none',
            background: 'rgba(42, 120, 82, 0.14)',
            color: '#1e5c3d',
            borderRadius: '8px',
            padding: '4px 7px',
            cursor: 'pointer',
          }}
        >
          <Volume2 size={14} />
        </button>
        <button
          onClick={() => audioEngine.speakChinese(card.chinese, true)}
          style={{
            border: 'none',
            background: 'rgba(42, 120, 82, 0.1)',
            color: '#1e5c3d',
            borderRadius: '8px',
            padding: '4px 7px',
            cursor: 'pointer',
          }}
        >
          <Turtle size={14} />
        </button>
      </div>

      <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--ink)', marginTop: '4px' }}>
        {card.english}
      </div>
    </div>

    {/* Word-by-word breakdown */}
    {card.breakdown.length > 0 && (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
        {card.breakdown.map((b, i) => (
          <button
            key={i}
            onClick={() => {
              const firstZh = Array.from(b.hanzi).find(isChineseChar);
              if (firstZh) onInspectChar(firstZh);
            }}
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '5px 9px',
              borderRadius: '11px',
              background: 'rgba(255, 255, 255, 0.72)',
              border: '1px solid rgba(168, 134, 72, 0.3)',
              cursor: 'pointer',
              color: 'var(--ink)',
            }}
          >
            <span style={{ fontFamily: 'var(--font-zh)', fontSize: '15px', fontWeight: 700 }}>
              {b.hanzi}
            </span>
            <span style={{ fontSize: '10.5px', color: 'var(--ink-soft)' }}>{b.meaning}</span>
          </button>
        ))}
      </div>
    )}

    {card.usage && (
      <div
        style={{
          padding: '9px 12px',
          borderRadius: '12px',
          background: 'rgba(217, 164, 65, 0.13)',
          border: '1px solid rgba(217, 164, 65, 0.28)',
          fontSize: '12.5px',
          lineHeight: 1.45,
          color: '#3b2f1c',
        }}
      >
        {card.usage}
      </div>
    )}

    {/* 2-Line A/B Dialogue */}
    {card.dialogue && card.dialogue.length >= 2 && (
      <div
        style={{
          padding: '10px 12px',
          borderRadius: '13px',
          background: 'rgba(255, 255, 255, 0.68)',
          border: '1px solid rgba(168, 134, 72, 0.28)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '10px',
            fontWeight: 800,
            textTransform: 'uppercase',
            color: 'var(--ink-soft)',
          }}
        >
          <MessageCircle size={12} /> Mini Dialogue (tap line to hear)
        </div>
        {card.dialogue.map((line, i) => (
          <div
            key={i}
            onClick={() => audioEngine.speakChinese(line.hanzi)}
            style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'flex-start',
              cursor: 'pointer',
              padding: '5px 7px',
              borderRadius: '9px',
              background: i === 0 ? 'rgba(42, 120, 82, 0.07)' : 'rgba(45, 92, 143, 0.07)',
            }}
          >
            <span
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: i === 0 ? '#2a7852' : '#2d5c8f',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 800,
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                marginTop: '2px',
              }}
            >
              {line.speaker}
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-zh)', fontSize: '14.5px', fontWeight: 700 }}>
                {line.hanzi}
              </div>
              <div style={{ fontSize: '11.5px', color: 'var(--ink-soft)' }}>{line.pinyin}</div>
              <div style={{ fontSize: '12px', color: '#463e32' }}>{line.english}</div>
            </div>
            <Volume2 size={13} color="#5c5344" style={{ marginTop: '4px', flexShrink: 0 }} />
          </div>
        ))}
      </div>
    )}
  </>
);
