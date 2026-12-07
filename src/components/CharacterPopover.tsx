import React from 'react';
import { Volume2, X, Sparkles } from 'lucide-react';
import type { CharacterPart } from '../types/shanghero';
import { detectSyllableTone, getToneColorClass } from '../engine/pinyinUtils';
import { audioEngine } from '../engine/audioEngine';

interface CharacterPopoverProps {
  part: CharacterPart | null;
  showToneColors: boolean;
  onClose: () => void;
}

export const CharacterPopover: React.FC<CharacterPopoverProps> = ({
  part,
  showToneColors,
  onClose,
}) => {
  if (!part) return null;

  const tone = detectSyllableTone(part.pinyin);
  const toneClass = getToneColorClass(tone, showToneColors);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(10, 18, 15, 0.68)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="parchment-card"
        style={{
          width: '100%',
          maxWidth: '440px',
          padding: '20px',
          marginBottom: '12px',
          position: 'relative',
          animation: 'floatGentle 0.25s ease-out 1',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close character breakdown"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1px solid rgba(92, 83, 68, 0.25)',
            background: 'rgba(92, 83, 68, 0.08)',
            color: 'var(--ink-soft)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            className={toneClass}
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '18px',
              background: 'rgba(168, 134, 72, 0.14)',
              border: '1.5px solid rgba(168, 134, 72, 0.4)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--font-zh)',
              fontSize: '42px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {part.char}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                className={toneClass}
                style={{ fontSize: '20px', fontWeight: 800 }}
              >
                {part.pinyin || '—'}
              </span>
              <button
                onClick={() => audioEngine.speakChinese(part.char)}
                style={{
                  border: 'none',
                  background: 'rgba(42, 120, 82, 0.14)',
                  color: '#236645',
                  borderRadius: '10px',
                  padding: '5px 8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <Volume2 size={14} /> Listen
              </button>
            </div>
            <div
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: 'var(--ink)',
                marginTop: '4px',
              }}
            >
              {part.meaning}
            </div>
          </div>
        </div>

        {part.radicals && part.radicals.length > 0 && (
          <div style={{ marginTop: '16px' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-soft)',
                marginBottom: '8px',
              }}
            >
              Building Blocks
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {part.radicals.map((rad, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '6px 11px',
                    borderRadius: '12px',
                    background: 'rgba(255, 255, 255, 0.72)',
                    border: '1px solid rgba(168, 134, 72, 0.35)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-zh)',
                      fontSize: '20px',
                      fontWeight: 700,
                      color: '#2b4a3e',
                    }}
                  >
                    {rad.part}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--ink)' }}>
                    {rad.meaning}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {part.story && (
          <div
            style={{
              marginTop: '14px',
              padding: '11px 13px',
              borderRadius: '14px',
              background: 'rgba(217, 164, 65, 0.14)',
              border: '1px solid rgba(217, 164, 65, 0.32)',
              display: 'flex',
              gap: '9px',
              alignItems: 'flex-start',
            }}
          >
            <Sparkles size={16} color="#9e6d14" style={{ marginTop: '2px', flexShrink: 0 }} />
            <div style={{ fontSize: '13.5px', lineHeight: 1.48, color: '#3b2f1c' }}>
              {part.story}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
