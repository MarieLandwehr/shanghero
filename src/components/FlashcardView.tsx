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

/** Delicate engraved manuscript corner ornaments */
const ScriptureCorners: React.FC = () => (
  <>
    {[
      { top: 9, left: 9, rot: 0 },
      { top: 9, right: 9, rot: 90 },
      { bottom: 9, right: 9, rot: 180 },
      { bottom: 9, left: 9, rot: 270 },
    ].map((pos, idx) => (
      <svg
        key={idx}
        width="22"
        height="22"
        viewBox="0 0 24 24"
        style={{
          position: 'absolute',
          top: pos.top,
          right: pos.right,
          bottom: pos.bottom,
          left: pos.left,
          transform: `rotate(${pos.rot}deg)`,
          pointerEvents: 'none',
          opacity: 0.42,
        }}
      >
        <path
          d="M2,18 L2,4 Q2,2 4,2 L18,2 M6,14 L6,6 L14,6 M2,9 Q7,9 9,2"
          fill="none"
          stroke="#704f24"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="9.5" cy="9.5" r="1.4" fill="#8b622c" />
      </svg>
    ))}
  </>
);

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

    const fromLib = wordLibraryLookup.get(char);
    if (fromLib) {
      setSelectedChar(fromLib);
      return;
    }

    const fallback = CHARACTER_FALLBACKS[char];
    if (fallback) {
      setSelectedChar(fallback);
      return;
    }

    setSelectedChar({
      char,
      pinyin: '',
      meaning: 'Tap Listen to hear pronunciation. You can add custom component notes in Library.',
    });
  };

  const handleFlip = () => {
    audioEngine.playCardFlip();
    setFlipped(true);
    const chineseText = card.type === 'word' ? card.hanzi : card.chinese;
    if (settings.sfxEnabled) {
      window.setTimeout(() => audioEngine.speakChinese(chineseText), 140);
    }
  };

  const renderClickableHanzi = (text: string, pinyinString: string, fontSize: number) => {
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
                background: 'rgba(130, 94, 42, 0.1)',
                border: '1px dashed rgba(130, 94, 42, 0.44)',
                borderRadius: '10px',
                padding: '2px 8px',
                cursor: 'pointer',
                lineHeight: 1.25,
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
      className="scripture-desk"
      style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
        padding: '12px 14px 14px',
        gap: '10px',
      }}
    >
      {/* Aged Scripture Manuscript Card */}
      <div
        className="scripture-card scroll-area"
        style={{
          flex: 1,
          minHeight: 0,
          padding: '18px 20px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <ScriptureCorners />

        {/* Faint Antique Seal Watermark */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontFamily: 'var(--font-zh)',
            fontSize: '128px',
            fontWeight: 700,
            color: 'rgba(116, 82, 38, 0.045)',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          尚
        </div>

        {/* Top Meta Strip */}
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '10.5px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '3px 10px',
              borderRadius: '6px',
              border: '1px solid rgba(118, 84, 38, 0.35)',
              background: 'rgba(130, 94, 42, 0.09)',
              color: '#5a3f1c',
            }}
          >
            {card.type === 'word' ? 'Scroll · Character' : 'Scroll · Phrase'}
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
                borderRadius: '6px',
                background: 'rgba(158, 50, 38, 0.14)',
                border: '1px solid rgba(158, 50, 38, 0.32)',
                color: '#8c281e',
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
              position: 'relative',
              zIndex: 1,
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
                    textShadow: '0 1px 0 rgba(255,250,235,0.7)',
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
                    fontFamily: 'var(--font-display)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: 'var(--ink-soft)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  Recall in Mandarin
                </div>
                <div
                  style={{
                    fontSize: '24px',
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

            {/* Front Helper Controls */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
              <button
                onClick={() => setShowHint((v) => !v)}
                style={{
                  border: '1px solid rgba(118, 84, 38, 0.38)',
                  background: 'rgba(255, 248, 228, 0.65)',
                  color: 'var(--ink-soft)',
                  borderRadius: '10px',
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
                      border: '1px solid rgba(34, 102, 68, 0.34)',
                      background: 'rgba(34, 102, 68, 0.1)',
                      color: '#1b5336',
                      borderRadius: '10px',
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
                      border: '1px solid rgba(34, 102, 68, 0.34)',
                      background: 'rgba(34, 102, 68, 0.08)',
                      color: '#1b5336',
                      borderRadius: '10px',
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
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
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

      {/* Bottom Action Bar: Reveal OR 4 FSRS Buttons */}
      {!flipped ? (
        <button
          onClick={handleFlip}
          className="btn-hero"
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '15.5px',
            fontFamily: 'var(--font-display)',
            letterSpacing: '0.06em',
          }}
        >
          Reveal Scripture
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
              <span style={{ fontSize: '10.5px', opacity: 0.85 }}>{intervals[b.grade]}</span>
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
      <div style={{ fontSize: '10.5px', color: 'var(--ink-soft)', marginTop: '4px' }}>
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
            border: '1px solid rgba(34, 102, 68, 0.25)',
            background: 'rgba(34, 102, 68, 0.12)',
            color: '#1b5336',
            borderRadius: '8px',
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
            border: '1px solid rgba(34, 102, 68, 0.25)',
            background: 'rgba(34, 102, 68, 0.08)',
            color: '#1b5336',
            borderRadius: '8px',
            padding: '4px 7px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <Turtle size={14} />
        </button>
      </div>

      <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--ink)', marginTop: '5px' }}>
        {card.meaning}
      </div>
    </div>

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
              borderRadius: '9px',
              background: 'rgba(255, 248, 228, 0.62)',
              border: '1px solid rgba(130, 94, 42, 0.35)',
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

    {card.story && (
      <div
        style={{
          padding: '10px 12px',
          borderRadius: '10px',
          background: 'rgba(176, 128, 48, 0.12)',
          border: '1px solid rgba(156, 112, 42, 0.32)',
          fontSize: '13px',
          lineHeight: 1.45,
          display: 'flex',
          gap: '8px',
        }}
      >
        <Sparkles size={15} color="#8c5f12" style={{ marginTop: '2px', flexShrink: 0 }} />
        <span>{card.story}</span>
      </div>
    )}

    {card.compound && (
      <div
        style={{
          padding: '9px 12px',
          borderRadius: '10px',
          background: 'rgba(255, 249, 232, 0.52)',
          border: '1px solid rgba(130, 94, 42, 0.28)',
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
            background: 'rgba(34, 102, 68, 0.12)',
            color: '#1b5336',
            borderRadius: '8px',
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
          borderRadius: '10px',
          background: 'rgba(255, 249, 232, 0.52)',
          border: '1px solid rgba(130, 94, 42, 0.28)',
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
              background: 'rgba(34, 102, 68, 0.12)',
              color: '#1b5336',
              borderRadius: '7px',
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
            border: '1px solid rgba(34, 102, 68, 0.25)',
            background: 'rgba(34, 102, 68, 0.12)',
            color: '#1b5336',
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
            border: '1px solid rgba(34, 102, 68, 0.25)',
            background: 'rgba(34, 102, 68, 0.08)',
            color: '#1b5336',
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
              borderRadius: '9px',
              background: 'rgba(255, 248, 228, 0.62)',
              border: '1px solid rgba(130, 94, 42, 0.3)',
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
          borderRadius: '10px',
          background: 'rgba(176, 128, 48, 0.11)',
          border: '1px solid rgba(156, 112, 42, 0.28)',
          fontSize: '12.5px',
          lineHeight: 1.45,
          color: '#3b2c17',
        }}
      >
        {card.usage}
      </div>
    )}

    {card.dialogue && card.dialogue.length >= 2 && (
      <div
        style={{
          padding: '10px 12px',
          borderRadius: '10px',
          background: 'rgba(255, 249, 232, 0.56)',
          border: '1px solid rgba(130, 94, 42, 0.28)',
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
              borderRadius: '8px',
              background: i === 0 ? 'rgba(34, 102, 68, 0.08)' : 'rgba(36, 76, 122, 0.08)',
            }}
          >
            <span
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: i === 0 ? '#226644' : '#244c7a',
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
              <div style={{ fontSize: '12px', color: '#463a2a' }}>{line.english}</div>
            </div>
            <Volume2 size={13} color="#5f4e39" style={{ marginTop: '4px', flexShrink: 0 }} />
          </div>
        ))}
      </div>
    )}
  </>
);
