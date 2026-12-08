import React, { useMemo, useState } from 'react';
import {
  Volume2,
  Turtle,
  Eye,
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
    <span style={{ fontSize: `${size}px`, fontWeight: 700, letterSpacing: '0.015em' }}>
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

  /**
   * Renders clean, flowing, unboxed tone-colored Chinese typography.
   * Every individual character is still smoothly tappable to inspect its components!
   */
  const renderFlowingClickableHanzi = (
    text: string,
    pinyinString: string,
    fontSize: number
  ) => {
    const syllables = tokenizePinyin(pinyinString).filter((t) => t.isWord);
    let sylIdx = 0;

    return (
      <div
        style={{
          fontFamily: 'var(--font-zh)',
          fontSize: `${fontSize}px`,
          fontWeight: 700,
          lineHeight: 1.38,
          letterSpacing: '0.03em',
          textAlign: 'center',
        }}
      >
        {Array.from(text).map((ch, idx) => {
          if (!isChineseChar(ch)) {
            return (
              <span key={idx} style={{ color: 'var(--ink)' }}>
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
              type="button"
              onClick={() => inspectCharacter(ch)}
              title={`Inspect ${ch}`}
              className={`hanzi-tap ${getToneColorClass(tone, settings.showToneColors)}`}
              style={{ fontSize: 'inherit', lineHeight: 'inherit' }}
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
      className="scripture-sheet"
      style={{
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Scrollable Airy Book-Page Body */}
      <div
        className="scroll-area"
        style={{
          flex: 1,
          minHeight: 0,
          padding: '18px 24px 28px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Minimal Meta Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '14px',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--ink-soft)',
              opacity: 0.78,
            }}
          >
            {card.type === 'word' ? 'Character · Word' : 'Phrase'}
          </span>

          {missedEarlierInRound && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11.5px',
                fontWeight: 800,
                color: '#9c3226',
              }}
            >
              <RotateCcw size={12} /> Retry Round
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
              gap: '16px',
              padding: '12px 4px',
            }}
          >
            {card.type === 'word' ? (
              <>
                <div
                  style={{
                    fontFamily: 'var(--font-zh)',
                    fontSize: card.hanzi.length > 2 ? '52px' : '72px',
                    fontWeight: 700,
                    color: 'var(--ink)',
                    lineHeight: 1.15,
                  }}
                >
                  {card.hanzi}
                </div>
                {showHint && (
                  <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={21} />
                )}
              </>
            ) : isPhraseZhFront ? (
              <>
                <div
                  style={{
                    fontFamily: 'var(--font-zh)',
                    fontSize: '34px',
                    fontWeight: 700,
                    color: 'var(--ink)',
                    lineHeight: 1.38,
                  }}
                >
                  {card.chinese}
                </div>
                {showHint && (
                  <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={18} />
                )}
              </>
            ) : (
              <>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: 'var(--ink-soft)',
                    letterSpacing: '0.06em',
                  }}
                >
                  How do you say this in Chinese?
                </div>
                <div
                  style={{
                    fontSize: '27px',
                    fontWeight: 800,
                    color: 'var(--ink)',
                    lineHeight: 1.34,
                    maxWidth: '330px',
                  }}
                >
                  {card.english}
                </div>
                {showHint && (
                  <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={18} />
                )}
              </>
            )}

            {/* Calm, lightweight front helpers */}
            <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
              <button onClick={() => setShowHint((v) => !v)} style={softPillBtn}>
                <Eye size={14} /> {showHint ? 'Hide Pinyin' : 'Pinyin Hint'}
              </button>

              {(card.type === 'word' || isPhraseZhFront) && (
                <>
                  <button
                    onClick={() => audioEngine.speakChinese(chinesePromptText, false)}
                    style={softAudioBtn}
                  >
                    <Volume2 size={14} /> Listen
                  </button>
                  <button
                    onClick={() => audioEngine.speakChinese(chinesePromptText, true)}
                    aria-label="Slow Mandarin audio"
                    style={softAudioBtn}
                  >
                    <Turtle size={15} />
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          /* BACK STATE — Airy, Editorial, Uncramped Scrollable Page */
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingBottom: '12px' }}>
            {card.type === 'word' ? (
              <WordBackContent
                card={card}
                settings={settings}
                renderFlowingClickableHanzi={renderFlowingClickableHanzi}
                onInspectChar={inspectCharacter}
              />
            ) : (
              <PhraseBackContent
                card={card}
                settings={settings}
                renderFlowingClickableHanzi={renderFlowingClickableHanzi}
                onInspectChar={inspectCharacter}
              />
            )}
          </div>
        )}
      </div>

      {/* Pinned Clean Bottom Action Footer */}
      <div
        style={{
          padding: '10px 18px 16px',
          borderTop: '1px solid var(--ink-faint)',
          background: 'rgba(246, 240, 226, 0.88)',
        }}
      >
        {!flipped ? (
          <button
            onClick={handleFlip}
            className="btn-hero"
            style={{ width: '100%', padding: '15px', fontSize: '16px', letterSpacing: '0.02em' }}
          >
            Show Answer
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
                <span style={{ fontSize: '10.5px', opacity: 0.78 }}>{intervals[b.grade]}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <CharacterPopover
        part={selectedChar}
        showToneColors={settings.showToneColors}
        onClose={() => setSelectedChar(null)}
      />
    </div>
  );
};

const softPillBtn: React.CSSProperties = {
  border: '1px solid rgba(110, 97, 80, 0.22)',
  background: 'rgba(255, 255, 255, 0.42)',
  color: 'var(--ink-soft)',
  borderRadius: '999px',
  padding: '7px 14px',
  fontSize: '12.5px',
  fontWeight: 700,
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  cursor: 'pointer',
};

const softAudioBtn: React.CSSProperties = {
  border: '1px solid rgba(34, 107, 71, 0.22)',
  background: 'rgba(34, 107, 71, 0.08)',
  color: '#1e5e3d',
  borderRadius: '999px',
  padding: '7px 13px',
  fontSize: '12.5px',
  fontWeight: 700,
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
  cursor: 'pointer',
};

const sectionHeading: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 800,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  color: 'var(--ink-soft)',
  opacity: 0.78,
  marginBottom: '8px',
};

const dividerStyle: React.CSSProperties = {
  height: '1px',
  background: 'var(--ink-faint)',
  width: '100%',
};

const WordBackContent: React.FC<{
  card: WordCard;
  settings: AppSettings;
  renderFlowingClickableHanzi: (t: string, p: string, s: number) => React.ReactNode;
  onInspectChar: (ch: string) => void;
}> = ({ card, settings, renderFlowingClickableHanzi, onInspectChar }) => (
  <>
    {/* Hero Meaning & Flowing Tappable Characters */}
    <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      {renderFlowingClickableHanzi(card.hanzi, card.pinyin, card.hanzi.length > 2 ? 42 : 56)}

      <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={19} />

      <div style={{ fontSize: '22px', fontWeight: 800, color: 'var(--ink)', marginTop: '2px' }}>
        {card.meaning}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
        <button onClick={() => audioEngine.speakChinese(card.hanzi, false)} style={softAudioBtn}>
          <Volume2 size={14} /> Listen
        </button>
        <button onClick={() => audioEngine.speakChinese(card.hanzi, true)} style={softAudioBtn} aria-label="Slow speed">
          <Turtle size={14} /> Slow
        </button>
      </div>

      <div style={{ fontSize: '11.5px', color: 'var(--ink-soft)', opacity: 0.72, marginTop: '2px' }}>
        Tap any character above to inspect its building blocks
      </div>
    </div>

    {/* Story / Mnemonic */}
    {card.story && (
      <>
        <div style={dividerStyle} />
        <div>
          <div style={sectionHeading}>Story & Memory</div>
          <div
            style={{
              borderLeft: '2.5px solid rgba(196, 146, 56, 0.55)',
              paddingLeft: '14px',
              fontSize: '14.5px',
              lineHeight: 1.6,
              color: '#382d1e',
            }}
          >
            {card.story}
          </div>
        </div>
      </>
    )}

    {/* Character Components List (Clean flowing rows, zero squeezed boxes) */}
    {card.characters.length > 0 && (
      <>
        <div style={dividerStyle} />
        <div>
          <div style={sectionHeading}>Character Parts</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {card.characters.map((ch, i) => (
              <button
                key={i}
                onClick={() => onInspectChar(ch.char)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '12px',
                  background: 'transparent',
                  border: 'none',
                  padding: '2px 0',
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-zh)', fontSize: '22px', fontWeight: 700, minWidth: '28px' }}>
                  {ch.char}
                </span>
                <span style={{ fontSize: '14px', color: 'var(--ink-soft)', fontWeight: 700 }}>
                  {ch.pinyin}
                </span>
                <span style={{ fontSize: '14.5px', color: 'var(--ink)' }}>{ch.meaning}</span>
              </button>
            ))}
          </div>
        </div>
      </>
    )}

    {/* Compound Word */}
    {card.compound && (
      <>
        <div style={dividerStyle} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <div style={sectionHeading}>Related Word</div>
            <div style={{ fontFamily: 'var(--font-zh)', fontSize: '19px', fontWeight: 700 }}>
              {card.compound.hanzi}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--ink-soft)', marginTop: '2px' }}>
              {card.compound.pinyin} · {card.compound.meaning}
            </div>
          </div>
          <button
            onClick={() => audioEngine.speakChinese(card.compound!.hanzi)}
            style={softAudioBtn}
            aria-label="Play compound word"
          >
            <Volume2 size={15} />
          </button>
        </div>
      </>
    )}

    {/* Example Sentence */}
    {card.example && (
      <>
        <div style={dividerStyle} />
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <div style={{ ...sectionHeading, marginBottom: 0 }}>Example Sentence</div>
            <button onClick={() => audioEngine.speakChinese(card.example!.hanzi)} style={softAudioBtn}>
              <Volume2 size={13} /> Play
            </button>
          </div>
          <div style={{ fontFamily: 'var(--font-zh)', fontSize: '18.5px', fontWeight: 700, lineHeight: 1.45 }}>
            {card.example.hanzi}
          </div>
          <div style={{ marginTop: '4px' }}>
            <TonePinyin pinyin={card.example.pinyin} enabled={settings.showToneColors} size={13.5} />
          </div>
          <div style={{ fontSize: '14.5px', color: 'var(--ink-soft)', marginTop: '4px', lineHeight: 1.5 }}>
            {card.example.english}
          </div>
        </div>
      </>
    )}

    {card.note && (
      <>
        <div style={dividerStyle} />
        <div style={{ fontSize: '13.5px', color: 'var(--ink-soft)', lineHeight: 1.55 }}>
          {card.note}
        </div>
      </>
    )}
  </>
);

const PhraseBackContent: React.FC<{
  card: PhraseCard;
  settings: AppSettings;
  renderFlowingClickableHanzi: (t: string, p: string, s: number) => React.ReactNode;
  onInspectChar: (ch: string) => void;
}> = ({ card, settings, renderFlowingClickableHanzi, onInspectChar }) => (
  <>
    {/* Hero Flowing Unboxed Chinese Phrase */}
    <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      {renderFlowingClickableHanzi(card.chinese, card.pinyin, 32)}

      <TonePinyin pinyin={card.pinyin} enabled={settings.showToneColors} size={17} />

      <div style={{ fontSize: '19px', fontWeight: 800, color: 'var(--ink)', marginTop: '2px' }}>
        {card.english}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
        <button onClick={() => audioEngine.speakChinese(card.chinese, false)} style={softAudioBtn}>
          <Volume2 size={14} /> Listen
        </button>
        <button onClick={() => audioEngine.speakChinese(card.chinese, true)} style={softAudioBtn} aria-label="Slow speed">
          <Turtle size={14} /> Slow
        </button>
      </div>

      <div style={{ fontSize: '11.5px', color: 'var(--ink-soft)', opacity: 0.72, marginTop: '2px' }}>
        Tap any character above to inspect its breakdown
      </div>
    </div>

    {/* Word-by-Word Breakdown (Airy horizontal wrap, no boxed tiles!) */}
    {card.breakdown.length > 0 && (
      <>
        <div style={dividerStyle} />
        <div>
          <div style={sectionHeading}>Word Breakdown</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {card.breakdown.map((b, i) => (
              <button
                key={i}
                onClick={() => {
                  const firstZh = Array.from(b.hanzi).find(isChineseChar);
                  if (firstZh) onInspectChar(firstZh);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '10px',
                  background: 'transparent',
                  border: 'none',
                  padding: '2px 0',
                  textAlign: 'left',
                  cursor: 'pointer',
                  color: 'var(--ink)',
                }}
              >
                <span style={{ fontFamily: 'var(--font-zh)', fontSize: '18px', fontWeight: 700 }}>
                  {b.hanzi}
                </span>
                <span style={{ fontSize: '13.5px', color: 'var(--ink-soft)', fontWeight: 700 }}>
                  {b.pinyin}
                </span>
                <span style={{ fontSize: '14px', color: 'var(--ink)', opacity: 0.88 }}>
                  — {b.meaning}
                </span>
              </button>
            ))}
          </div>
        </div>
      </>
    )}

    {/* Usage Note */}
    {card.usage && (
      <>
        <div style={dividerStyle} />
        <div>
          <div style={sectionHeading}>Usage</div>
          <div
            style={{
              borderLeft: '2.5px solid rgba(196, 146, 56, 0.55)',
              paddingLeft: '14px',
              fontSize: '14.5px',
              lineHeight: 1.58,
              color: '#382d1e',
            }}
          >
            {card.usage}
          </div>
        </div>
      </>
    )}

    {/* 2-Line Mini Dialogue (Open, calm layout) */}
    {card.dialogue && card.dialogue.length >= 2 && (
      <>
        <div style={dividerStyle} />
        <div>
          <div style={sectionHeading}>Mini Dialogue · Tap to Hear</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {card.dialogue.map((line, i) => (
              <div
                key={i}
                onClick={() => audioEngine.speakChinese(line.hanzi)}
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    background: i === 0 ? 'rgba(34, 107, 71, 0.16)' : 'rgba(36, 82, 133, 0.16)',
                    color: i === 0 ? '#1d5d3d' : '#1f4775',
                    fontSize: '11.5px',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    marginTop: '3px',
                  }}
                >
                  {line.speaker}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-zh)', fontSize: '16.5px', fontWeight: 700, lineHeight: 1.4 }}>
                    {line.hanzi}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--ink-soft)', marginTop: '2px' }}>
                    {line.pinyin}
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#463b2c', marginTop: '2px', lineHeight: 1.45 }}>
                    {line.english}
                  </div>
                </div>
                <Volume2 size={14} color="#6e6150" style={{ marginTop: '5px', flexShrink: 0, opacity: 0.7 }} />
              </div>
            ))}
          </div>
        </div>
      </>
    )}
  </>
);
