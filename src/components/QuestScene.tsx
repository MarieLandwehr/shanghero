import React, { useEffect, useState } from 'react';
import { Sparkles, FastForward } from 'lucide-react';
import type { QuestId } from '../types/shanghero';
import { QUESTS } from '../data/quests';

export type QuestVisualPhase = 'arrival' | 'active' | 'victory';

interface QuestSceneProps {
  questId: QuestId;
  phase: QuestVisualPhase;
  /** 0..100 smooth progress percentage */
  progressPct: number;
  /** 0..10 discrete 10% milestone level */
  milestone: number;
  /** Monotonic counter incremented on every passing card for micro-FX */
  hitPulse: number;
  /** Monotonic counter incremented on Again for playful miss wobble */
  missPulse: number;
  /** Latest milestone announcement toast */
  milestoneBanner: string | null;
  remainingCards: number;
  onSkipArrival?: () => void;
  onContinueFromVictory?: () => void;
}

export const QuestScene: React.FC<QuestSceneProps> = ({
  questId,
  phase,
  progressPct,
  milestone,
  hitPulse,
  missPulse,
  milestoneBanner,
  remainingCards,
  onSkipArrival,
  onContinueFromVictory,
}) => {
  const quest = QUESTS[questId];
  const [showSpellFx, setShowSpellFx] = useState(false);
  const [showMissFx, setShowMissFx] = useState(false);

  useEffect(() => {
    if (hitPulse === 0) return;
    setShowSpellFx(true);
    const t = window.setTimeout(() => setShowSpellFx(false), 580);
    return () => window.clearTimeout(t);
  }, [hitPulse]);

  useEffect(() => {
    if (missPulse === 0) return;
    setShowMissFx(true);
    const t = window.setTimeout(() => setShowMissFx(false), 520);
    return () => window.clearTimeout(t);
  }, [missPulse]);

  const isFullscreen = phase === 'arrival' || phase === 'victory';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: isFullscreen ? '100%' : '37%',
        minHeight: isFullscreen ? '100%' : '215px',
        flexShrink: 0,
        overflow: 'hidden',
        transition: 'height 0.72s cubic-bezier(0.22, 1, 0.36, 1), min-height 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
        borderBottom: isFullscreen ? 'none' : '1.5px solid rgba(235, 212, 152, 0.28)',
      }}
    >
      {/* Dynamic Quest Artwork Layer (10% milestones built right in!) */}
      <div
        className={showMissFx ? 'anim-shake' : ''}
        style={{ width: '100%', height: '100%', position: 'relative' }}
      >
        {questId === 'foe' && (
          <BrambleGolemArt milestone={milestone} progressPct={progressPct} showSpellFx={showSpellFx} />
        )}
        {questId === 'hamlet' && (
          <HedgehogHamletArt milestone={milestone} showSpellFx={showSpellFx} />
        )}
        {questId === 'lantern' && (
          <LanternTreeArt milestone={milestone} showSpellFx={showSpellFx} />
        )}
        {questId === 'festival' && (
          <FestivalPlazaArt milestone={milestone} showSpellFx={showSpellFx} />
        )}
      </div>

      {/* Playful Miss Badge on "Again" */}
      {showMissFx && phase === 'active' && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(184, 68, 55, 0.85)',
            color: '#fff5e6',
            fontWeight: 800,
            fontSize: '12.5px',
            pointerEvents: 'none',
            boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
          }}
        >
          Dodged! Back in queue
        </div>
      )}

      {/* ACTIVE HUD: Progress Bar + Remaining Counter + 10% Milestone Toast */}
      {phase === 'active' && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '52px',
              right: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              pointerEvents: 'none',
            }}
          >
            <div
              className="glass-pill"
              style={{
                flex: 1,
                padding: '6px 11px',
                borderRadius: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '11px',
                  fontWeight: 800,
                }}
              >
                <span style={{ color: '#f8da85' }}>{quest.title}</span>
                <span style={{ opacity: 0.85 }}>
                  {Math.round(progressPct)}% · {remainingCards} left
                </span>
              </div>
              <div
                style={{
                  height: '6px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.14)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${Math.min(100, Math.max(2, progressPct))}%`,
                    background: `linear-gradient(90deg, ${quest.accentColor}, #ffe58a)`,
                    borderRadius: '999px',
                    transition: 'width 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </div>
            </div>
          </div>

          {milestoneBanner && (
            <div
              style={{
                position: 'absolute',
                bottom: '10px',
                left: '14px',
                right: '14px',
                padding: '7px 12px',
                borderRadius: '13px',
                background: 'rgba(18, 33, 28, 0.88)',
                border: '1px solid rgba(246, 206, 107, 0.55)',
                color: '#ffefbf',
                fontSize: '12px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                pointerEvents: 'none',
              }}
            >
              <Sparkles size={14} color="#f6ce6b" style={{ flexShrink: 0 }} />
              <span>{milestoneBanner}</span>
            </div>
          )}
        </>
      )}

      {/* FULL-SCREEN ARRIVAL CINEMATIC ("Quest Started") */}
      {phase === 'arrival' && (
        <div
          onClick={onSkipArrival}
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(11,18,16,0.45) 0%, rgba(11,18,16,0.18) 45%, rgba(11,18,16,0.88) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '54px 24px 42px',
            textAlign: 'center',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              padding: '5px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(246, 206, 107, 0.5)',
              background: 'rgba(17, 29, 25, 0.72)',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: '#f6ce6b',
            }}
          >
            QUEST STARTED · {quest.badge}
          </div>

          <div style={{ maxWidth: '340px' }}>
            <h1
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '30px',
                color: '#fff6de',
                textShadow: '0 4px 24px rgba(0,0,0,0.75)',
                lineHeight: 1.2,
              }}
            >
              {quest.title}
            </h1>
            <div
              style={{
                width: '90px',
                height: '2px',
                margin: '12px auto',
                background: 'linear-gradient(90deg, transparent, #f6ce6b, transparent)',
              }}
            />
            <p
              style={{
                margin: 0,
                fontSize: '15px',
                lineHeight: 1.5,
                color: 'rgba(250, 242, 224, 0.92)',
                textShadow: '0 2px 12px rgba(0,0,0,0.75)',
              }}
            >
              {quest.arrivalLine}
            </p>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              opacity: 0.78,
              color: '#f6e7c4',
            }}
          >
            <FastForward size={13} /> Tap anywhere to begin right away
          </div>
        </div>
      )}

      {/* FULL-SCREEN VICTORY FINALE */}
      {phase === 'victory' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(16,28,22,0.22) 0%, rgba(16,28,22,0.18) 45%, rgba(14,24,20,0.92) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            padding: '28px 24px 44px',
            textAlign: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              padding: '5px 14px',
              borderRadius: '999px',
              background: 'rgba(246, 206, 107, 0.22)',
              border: '1px solid rgba(255, 228, 138, 0.75)',
              color: '#ffeaad',
              fontSize: '11.5px',
              fontWeight: 800,
              letterSpacing: '0.16em',
            }}
          >
            QUEST CONQUERED!
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '29px',
              color: '#fff8e3',
              textShadow: '0 4px 24px rgba(0,0,0,0.65)',
            }}
          >
            {quest.victoryTitle}
          </h1>

          <p
            style={{
              margin: 0,
              maxWidth: '330px',
              fontSize: '15px',
              lineHeight: 1.5,
              color: 'rgba(255, 248, 230, 0.92)',
            }}
          >
            {quest.victoryLine}
          </p>

          <button
            className="btn-hero"
            onClick={onContinueFromVictory}
            style={{ width: '100%', maxWidth: '300px', padding: '15px', fontSize: '15.5px', marginTop: '6px' }}
          >
            Return to Village Celebration
          </button>
        </div>
      )}
    </div>
  );
};

/* =====================================================================
 * QUEST 1: THE BRAMBLE GOLEM (10 Milestones: 0 -> 10)
 * ===================================================================== */
const BrambleGolemArt: React.FC<{
  milestone: number;
  progressPct: number;
  showSpellFx: boolean;
}> = ({ milestone, progressPct, showSpellFx }) => {
  const defeated = milestone >= 10;
  const golemScale = Math.max(0.45, 1 - milestone * 0.045);

  return (
    <svg viewBox="0 0 420 260" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="q1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={milestone >= 6 ? '#2d626e' : '#152136'} />
          <stop offset="100%" stopColor={milestone >= 6 ? '#76b59d' : '#263a3e'} />
        </linearGradient>
        <radialGradient id="q1-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={milestone >= 7 ? '#fff3a8' : '#7cf5d6'} />
          <stop offset="100%" stopColor="#42b8a6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="420" height="260" fill="url(#q1-sky)" />
      {/* Distant Forest Silhouettes */}
      <path d="M0,185 Q95,120 210,160 Q320,115 420,175 L420,260 L0,260 Z" fill="#18302a" />
      <ellipse cx="210" cy="222" rx="165" ry="32" fill="#234538" />

      {/* 5 Ancient Standing Rune Stones (light up at milestones 3 and 6) */}
      {[
        [66, 178, 3], [122, 162, 3], [210, 152, 6], [298, 162, 3], [354, 178, 6],
      ].map(([x, y, req], i) => {
        const lit = milestone >= req;
        return (
          <g key={i} transform={`translate(${x}, ${y})`}>
            <polygon points="-12,26 -8,-22 0,-28 9,-20 12,26" fill="#3a4c49" stroke="#22302d" strokeWidth="1.5" />
            <path
              d="M0,-14 L0,12 M-5,-4 L5,-4 M-4,5 L4,5"
              stroke={lit ? '#ffe88a' : '#587872'}
              strokeWidth="2.2"
              opacity={lit ? 1 : 0.4}
            />
            {lit && <circle cx="0" cy="-2" r="18" fill="#ffe88a" opacity="0.22" className="anim-aura" />}
          </g>
        );
      })}

      {/* Rune Circle on Clearing Floor */}
      <ellipse
        cx="210"
        cy="214"
        rx="88"
        ry="18"
        fill="none"
        stroke={milestone >= 3 ? '#7be0c3' : '#4a6b65'}
        strokeWidth="2"
        strokeDasharray="8 6"
        opacity={0.75}
      />

      {/* THE BRAMBLE GOLEM (cracks & dissolves across milestones 1..9, vanishes at 10!) */}
      {!defeated ? (
        <g transform={`translate(210, 146) scale(${golemScale})`} className="anim-float">
          {/* Outer Bramble Shield (breaks at milestone 2) */}
          {milestone < 2 && (
            <ellipse
              cx="0"
              cy="6"
              rx="64"
              ry="58"
              fill="none"
              stroke="#9a6ce8"
              strokeWidth="3.5"
              strokeDasharray="12 6"
              opacity="0.72"
            />
          )}

          {/* Shadowy Thorny Cloak (dissolves at milestone 8) */}
          {milestone < 8 && (
            <path
              d="M-54,44 Q-62,-18 -26,-52 Q0,-66 26,-52 Q62,-18 54,44 Q22,56 -54,44 Z"
              fill={milestone >= 5 ? '#2c4d3f' : '#252138'}
              stroke="#46355e"
              strokeWidth="3"
            />
          )}

          {/* Horned Bramble Crown (cracks at milestone 7) */}
          {milestone < 9 && (
            <g opacity={milestone >= 7 ? 0.55 : 1}>
              <path d="M-24,-48 L-42,-78 L-12,-58 Z" fill="#3a2f47" />
              <path d="M24,-48 L42,-78 L12,-58 Z" fill="#3a2f47" />
            </g>
          )}

          {/* Glowing Spirit Core */}
          <circle cx="0" cy="0" r={milestone >= 7 ? 38 : 26} fill="url(#q1-core)" className="anim-aura" />
          <polygon
            points="0,-24 18,0 0,24 -18,0"
            fill={milestone >= 7 ? '#ffea8c' : '#7cf5d6'}
            stroke="#ffffff"
            strokeWidth="2"
          />

          {/* Glowing Eyes */}
          <circle cx="-13" cy="-22" r="4" fill="#ffe98f" />
          <circle cx="13" cy="-22" r="4" fill="#ffe98f" />

          {/* Golden Fracture Lines appearing at Milestones 1, 4, 7 */}
          {milestone >= 1 && (
            <path d="M-36,-18 L-16,-6 L-26,12" stroke="#ffe585" strokeWidth="2.5" fill="none" />
          )}
          {milestone >= 4 && (
            <path d="M38,-14 L18,2 L28,22" stroke="#ffe585" strokeWidth="2.5" fill="none" />
          )}
          {milestone >= 7 && (
            <path d="M0,-48 L-6,-22 L8,-10 L-4,26" stroke="#fff3b5" strokeWidth="3" fill="none" />
          )}
        </g>
      ) : (
        /* 100% BANISHED: Radiant Sunlit Spirit Burst & Butterflies */
        <g transform="translate(210, 146)">
          <circle cx="0" cy="0" r="76" fill="url(#q1-core)" className="anim-aura" />
          {[
            [-55, -28], [-22, -48], [28, -42], [62, -16], [-44, 18], [46, 22], [0, -14],
          ].map(([bx, by], i) => (
            <circle key={i} cx={bx} cy={by} r="4.5" fill="#fff1a6" className="anim-float" />
          ))}
        </g>
      )}

      {/* Per-Card Spell Impact Micro-FX */}
      {showSpellFx && (
        <g transform="translate(210, 142)" style={{ animation: 'spellFly 0.52s ease-out forwards' }}>
          <circle cx="0" cy="0" r="24" fill="#ffe994" opacity="0.7" />
          <polygon points="0,-32 8,-8 32,0 8,8 0,32 -8,8 -32,0 -8,-8" fill="#ffffff" />
        </g>
      )}

      {/* HP Bar subtle indicator along very bottom edge */}
      <rect x="0" y="256" width={`${Math.max(0, 100 - progressPct)}%`} height="4" fill="#a864ff" opacity="0.6" />
    </svg>
  );
};

/* =====================================================================
 * QUEST 2: HEDGEHOG-NIBBLED HAMLET (10 Milestones: 0 -> 10)
 * ===================================================================== */
const HedgehogHamletArt: React.FC<{ milestone: number; showSpellFx: boolean }> = ({
  milestone,
  showSpellFx,
}) => (
  <svg viewBox="0 0 420 260" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="q2-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={milestone >= 8 ? '#4c8894' : '#355362'} />
        <stop offset="100%" stopColor={milestone >= 8 ? '#f6d692' : '#cf9b74'} />
      </linearGradient>
    </defs>

    <rect width="420" height="260" fill="url(#q2-sky)" />
    <path d="M0,175 Q110,130 220,158 Q330,126 420,165 L420,260 L0,260 Z" fill="#2b5542" />
    {/* Sparkling Brook */}
    <path d="M0,218 Q135,196 240,218 Q340,238 420,214 L420,245 Q335,260 230,242 Q125,222 0,244 Z" fill="#5aa8b0" />

    {/* Scattered Nibbled Wood Planks (cleared at Milestone 1) */}
    {milestone < 1 && (
      <g fill="#7d5634">
        <rect x="82" y="188" width="22" height="5" rx="2" transform="rotate(14 82 188)" />
        <rect x="195" y="198" width="26" height="5" rx="2" transform="rotate(-12 195 198)" />
        <rect x="280" y="186" width="20" height="5" rx="2" transform="rotate(20 280 186)" />
      </g>
    )}

    {/* Milestone 2: Arched Wooden Footbridge Rebuilt */}
    {milestone >= 2 && (
      <g transform="translate(174, 206)">
        <path d="M0,12 Q36,-8 72,12" stroke="#7d5330" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M4,2 Q36,-16 68,2" stroke="#a87446" strokeWidth="3" fill="none" />
      </g>
    )}

    {/* Milestone 3 & 4: Cottage #1 Walls + Thatched Roof */}
    {milestone >= 3 && (
      <g transform="translate(64, 126)">
        <rect x="10" y="34" width="76" height="48" rx="4" fill="#f2e4c4" stroke="#61442c" strokeWidth="2.2" />
        <path d="M40,82 L40,56 Q48,48 56,56 L56,82 Z" fill="#734828" />
        <rect x="18" y="44" width="14" height="14" rx="2" fill="#ffd878" stroke="#5a3f28" strokeWidth="1.6" />
        {milestone >= 4 && (
          <path d="M0,38 Q48,-10 96,38 Z" fill="#8f6338" stroke="#5c3e22" strokeWidth="2" />
        )}
        {milestone >= 8 && (
          <g>
            <rect x="16" y="57" width="18" height="4" fill="#6b4528" />
            <circle cx="20" cy="56" r="2.8" fill="#e66760" />
            <circle cx="25" cy="55" r="2.8" fill="#f7c95c" />
            <circle cx="30" cy="56" r="2.8" fill="#e66760" />
          </g>
        )}
      </g>
    )}

    {/* Milestone 5: Woodland Bakery & Smoking Chimney */}
    {milestone >= 5 && (
      <g transform="translate(262, 118)">
        <rect x="64" y="6" width="12" height="28" fill="#6e5c4f" />
        <circle cx="70" cy="2" r="6" fill="#fff5e6" style={{ animation: 'smokeRise 3.5s ease-out infinite' }} />
        <rect x="8" y="38" width="84" height="52" rx="4" fill="#f5e6c8" stroke="#61442c" strokeWidth="2.2" />
        <path d="M0,42 Q50,-8 100,42 Z" fill="#7c5230" stroke="#53351d" strokeWidth="2" />
        <rect x="20" y="50" width="18" height="15" rx="3" fill="#ffd878" stroke="#5a3f28" strokeWidth="1.6" />
        <path d="M52,90 L52,62 Q62,53 72,62 L72,90 Z" fill="#754929" />
      </g>
    )}

    {/* Milestone 6: Spinning Wooden Waterwheel */}
    {milestone >= 6 && (
      <g transform="translate(362, 198)">
        <circle cx="0" cy="0" r="18" fill="none" stroke="#855833" strokeWidth="3.5" />
        <line x1="-18" y1="0" x2="18" y2="0" stroke="#855833" strokeWidth="2.5" />
        <line x1="0" y1="-18" x2="0" y2="18" stroke="#855833" strokeWidth="2.5" />
      </g>
    )}

    {/* Milestone 7: Glowing Lantern Posts */}
    {milestone >= 7 && (
      <g>
        {[162, 250].map((lx, i) => (
          <g key={i} transform={`translate(${lx}, 168)`}>
            <line x1="0" y1="0" x2="0" y2="34" stroke="#4d3724" strokeWidth="3" />
            <circle cx="6" cy="4" r="12" fill="#ffe285" opacity="0.32" className="anim-aura" />
            <rect x="3" y="0" width="6" height="9" rx="2" fill="#ffdf7d" />
          </g>
        ))}
      </g>
    )}

    {/* Milestone 9: Bunting Flags & Waving Villagers */}
    {milestone >= 9 && (
      <g>
        <path d="M148,148 Q210,168 274,145" stroke="#f7d377" strokeWidth="2" fill="none" />
        <g transform="translate(135, 192)" className="anim-walk">
          <path d="M-5,14 L-4,2 L4,2 L5,14 Z" fill="#c95b48" />
          <circle cx="0" cy="-3" r="4.5" fill="#f8dbb8" />
        </g>
        <g transform="translate(274, 192)" className="anim-walk">
          <path d="M-5,14 L-4,2 L4,2 L5,14 Z" fill="#3a7d65" />
          <circle cx="0" cy="-3" r="4.5" fill="#f8dbb8" />
        </g>
      </g>
    )}

    {/* THE MIGHTY HEDGEHOGS (Mischievous at 0%, peeking at 1..9, bringing berry basket at 10!) */}
    <g
      transform={
        milestone === 0
          ? 'translate(185, 196)'
          : milestone < 10
            ? 'translate(38, 206)'
            : 'translate(205, 196)'
      }
      className="anim-walk"
    >
      <ellipse cx="0" cy="0" rx="14" ry="9" fill="#6b4b34" />
      <ellipse cx="10" cy="2" rx="6" ry="5" fill="#d9b796" />
      <circle cx="14" cy="1" r="1.5" fill="#1e1712" />
      <circle cx="11" cy="-1" r="1.3" fill="#1e1712" />
      {milestone >= 10 && (
        /* Apology Basket of Wild Berries! */
        <g transform="translate(20, -2)">
          <path d="M-6,4 L6,4 L4,10 L-4,10 Z" fill="#b88446" />
          <circle cx="-2" cy="2" r="2.2" fill="#d94e5a" />
          <circle cx="2" cy="1.5" r="2.2" fill="#d94e5a" />
          <circle cx="0" cy="3" r="2" fill="#7c4eb8" />
        </g>
      )}
    </g>

    {showSpellFx && (
      <g transform="translate(210, 155)" style={{ animation: 'spellFly 0.52s ease-out forwards' }}>
        <circle cx="0" cy="0" r="22" fill="#ffe58a" opacity="0.65" />
        <polygon points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6" fill="#fffdf2" />
      </g>
    )}
  </svg>
);

/* =====================================================================
 * QUEST 3: AWAKENING THE LANTERN TREE (10 Milestones: 0 -> 10)
 * ===================================================================== */
const LanternTreeArt: React.FC<{ milestone: number; showSpellFx: boolean }> = ({
  milestone,
  showSpellFx,
}) => (
  <svg viewBox="0 0 420 260" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="q3-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={milestone >= 8 ? '#244e5c' : '#132030'} />
        <stop offset="100%" stopColor={milestone >= 8 ? '#558778' : '#213a36'} />
      </linearGradient>
      <radialGradient id="q3-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffe794" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#f5a638" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="420" height="260" fill="url(#q3-sky)" />
    {/* Shrine Hill & Stone Steps */}
    <ellipse cx="210" cy="236" rx="190" ry="44" fill="#1e3c30" />
    <rect x="172" y="216" width="76" height="10" rx="2" fill="#636b64" />
    <rect x="182" y="206" width="56" height="10" rx="2" fill="#737d74" />

    {/* Milestone 9-10 Radiant Golden Canopy Halo */}
    {milestone >= 9 && <circle cx="210" cy="108" r="102" fill="url(#q3-glow)" opacity="0.45" className="anim-aura" />}

    {/* Majestic Ancient Spirit Oak Trunk & Canopy */}
    <path
      d="M192,208 Q196,155 186,120 L234,120 Q224,155 228,208 Q210,202 192,208 Z"
      fill="#4c3626"
    />
    {/* Milestone 2: Glowing Root Runes */}
    {milestone >= 2 && (
      <path d="M198,198 Q210,185 222,198 M208,162 L208,188" stroke="#7ef0cf" strokeWidth="2.4" fill="none" className="anim-aura" />
    )}
    <g fill={milestone >= 8 ? '#2f6a4d' : '#1b3d31'}>
      <circle cx="210" cy="94" r="64" />
      <circle cx="148" cy="112" r="46" />
      <circle cx="272" cy="112" r="46" />
    </g>

    {/* Sleepy Tangled Vines (disappear at Milestones 1 & 5) */}
    {milestone < 1 && (
      <path d="M165,222 Q208,202 254,224" stroke="#2c2440" strokeWidth="5.5" fill="none" />
    )}
    {milestone < 5 && (
      <path d="M180,140 Q212,162 240,140 M184,168 Q210,186 236,166" stroke="#2c2440" strokeWidth="4.5" fill="none" />
    )}

    {/* Milestone 4: Twin Stone Shrine Braziers */}
    {milestone >= 4 && (
      <g>
        {[148, 272].map((bx, i) => (
          <g key={i} transform={`translate(${bx}, 202)`}>
            <rect x="-7" y="4" width="14" height="14" rx="2" fill="#636b64" />
            <circle cx="0" cy="-2" r="14" fill="url(#q3-glow)" className="anim-aura" />
            <path d="M-5,4 Q0,-10 5,4 Z" fill="#ffd970" />
          </g>
        ))}
      </g>
    )}

    {/* Hanging Spirit Lanterns (light up at Milestones 3, 6, 8) */}
    {[
      [130, 146, 3], [176, 138, 3], [244, 138, 3],
      [290, 146, 6], [156, 108, 6], [264, 108, 6],
      [210, 74, 8], [185, 88, 8], [235, 88, 8],
    ].map(([lx, ly, req], i) => {
      const lit = milestone >= req;
      return (
        <g key={i} transform={`translate(${lx}, ${ly})`} className="anim-lantern">
          <line x1="0" y1="-10" x2="0" y2="0" stroke="#7d643d" strokeWidth="1.5" />
          {lit && <circle cx="0" cy="6" r="18" fill="url(#q3-glow)" />}
          <rect
            x="-4.5"
            y="0"
            width="9"
            height="12"
            rx="3.5"
            fill={lit ? '#ffea94' : '#3d4745'}
            stroke="#694c24"
            strokeWidth="1.3"
          />
        </g>
      );
    })}

    {/* Milestones 8-10: Golden Blossoms across the Canopy */}
    {milestone >= 8 && (
      <g>
        {[
          [142, 92], [178, 66], [214, 54], [248, 68], [282, 96],
          [165, 118], [255, 118], [208, 106],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={milestone >= 10 ? 5.5 : 3.8}
            fill="#ffe28a"
            className="anim-float"
          />
        ))}
      </g>
    )}

    {showSpellFx && (
      <g transform="translate(210, 118)" style={{ animation: 'spellFly 0.52s ease-out forwards' }}>
        <circle cx="0" cy="0" r="24" fill="#ffe994" opacity="0.7" />
      </g>
    )}
  </svg>
);

/* =====================================================================
 * QUEST 4: TWILIGHT FESTIVAL PREP (10 Milestones: 0 -> 10)
 * ===================================================================== */
const FestivalPlazaArt: React.FC<{ milestone: number; showSpellFx: boolean }> = ({
  milestone,
  showSpellFx,
}) => (
  <svg viewBox="0 0 420 260" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }}>
    <defs>
      <linearGradient id="q4-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#121d33" />
        <stop offset="100%" stopColor="#2e3f54" />
      </linearGradient>
      <radialGradient id="q4-fire" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffe58c" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#ff7b3b" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="420" height="260" fill="url(#q4-sky)" />
    {/* Starry valley sky */}
    {[
      [55, 36], [118, 24], [186, 48], [248, 28], [322, 42], [374, 30], [88, 72], [344, 78],
    ].map(([sx, sy], i) => (
      <circle key={i} cx={sx} cy={sy} r="1.4" fill="#fff7dc" opacity="0.8" />
    ))}

    {/* Distant valley ridge & circular stone plaza */}
    <path d="M0,180 Q115,135 210,165 Q315,130 420,175 L420,260 L0,260 Z" fill="#1b3030" />
    <ellipse cx="210" cy="220" rx="185" ry="38" fill="#595a58" stroke="#787568" strokeWidth="2.5" />

    {/* Wooden Festival Posts */}
    <line x1="48" y1="95" x2="48" y2="215" stroke="#5c3e26" strokeWidth="5" />
    <line x1="372" y1="95" x2="372" y2="215" stroke="#5c3e26" strokeWidth="5" />

    {/* Milestone 2: Twinkling Fairy-Light Garlands */}
    {milestone >= 2 && (
      <g>
        <path d="M48,108 Q210,148 372,108" stroke="#f2cf7e" strokeWidth="1.8" fill="none" />
        {[82, 126, 170, 210, 250, 294, 338].map((lx, i) => (
          <circle
            key={i}
            cx={lx}
            cy={115 + Math.sin((i / 6) * Math.PI) * 18}
            r="4"
            fill="#ffe694"
            className="anim-aura"
          />
        ))}
      </g>
    )}

    {/* Milestone 5: Woven Flower Archway */}
    {milestone >= 5 && (
      <g transform="translate(210, 174)">
        <path d="M-42,26 Q-42,-26 0,-28 Q42,-26 42,26" stroke="#3c734e" strokeWidth="7" fill="none" />
        <circle cx="-26" cy="-14" r="4" fill="#f7a08c" />
        <circle cx="0" cy="-28" r="4.5" fill="#ffe180" />
        <circle cx="26" cy="-14" r="4" fill="#f7a08c" />
      </g>
    )}

    {/* Milestone 3: Tea & Mooncake Stall (Left) */}
    {milestone >= 3 && (
      <g transform="translate(64, 154)">
        <rect x="0" y="20" width="62" height="32" fill="#825634" rx="2" />
        <polygon points="-6,22 68,22 60,4 2,4" fill="#c95b48" />
        <rect x="8" y="4" width="12" height="18" fill="#f7e4bc" />
        <rect x="36" y="4" width="12" height="18" fill="#f7e4bc" />
      </g>
    )}

    {/* Milestone 6: Lantern Craft Stall (Right) */}
    {milestone >= 6 && (
      <g transform="translate(294, 154)">
        <rect x="0" y="20" width="62" height="32" fill="#7d5232" rx="2" />
        <polygon points="-6,22 68,22 60,4 2,4" fill="#3a7865" />
        <circle cx="18" cy="28" r="6" fill="#ffe285" />
        <circle cx="34" cy="28" r="6" fill="#ff9e6b" />
        <circle cx="48" cy="28" r="6" fill="#ffe285" />
      </g>
    )}

    {/* Milestone 1 & 4: Central Hearth Fire + Bubbling Spiced Cauldron */}
    <g transform="translate(210, 206)">
      <ellipse cx="0" cy="10" rx="22" ry="7" fill="#3d3c3a" />
      {milestone >= 1 && (
        <>
          <circle cx="0" cy="0" r="28" fill="url(#q4-fire)" className="anim-aura" />
          <path d="M-9,8 Q0,-12 9,8 Z" fill="#ffbe4f" />
        </>
      )}
      {milestone >= 4 && (
        <g>
          <ellipse cx="0" cy="-3" rx="12" ry="9" fill="#2c2e33" />
          <circle cx="-3" cy="-14" r="4" fill="#ffeec2" style={{ animation: 'smokeRise 3s ease-out infinite' }} />
        </g>
      )}
    </g>

    {/* Milestone 7 & 8: Musicians & Banquet Tables */}
    {milestone >= 7 && (
      <g transform="translate(154, 198)" className="anim-walk">
        <path d="M-5,14 L-4,2 L4,2 L5,14 Z" fill="#d9963b" />
        <circle cx="0" cy="-3" r="4.5" fill="#f7d8b5" />
        <text x="7" y="-8" fontSize="11" fill="#ffe89c">♪</text>
      </g>
    )}
    {milestone >= 8 && (
      <g transform="translate(248, 202)">
        <rect x="-18" y="0" width="36" height="10" rx="2" fill="#9c6a3d" />
        <circle cx="-6" cy="-3" r="3" fill="#ffe69e" />
        <circle cx="6" cy="-3" r="3" fill="#e87964" />
      </g>
    )}

    {/* Milestone 9 & 10: Rising Golden Sky Lanterns! */}
    {milestone >= 9 && (
      <g>
        {[
          [110, 145, 0], [168, 128, 0.8], [218, 118, 1.4], [268, 134, 0.4], [318, 148, 1.1],
          ...(milestone >= 10 ? [[135, 95, 0.2], [200, 82, 0.9], [285, 92, 1.6], [242, 65, 0.5]] : []),
        ].map(([lx, ly, delay], i) => (
          <g
            key={i}
            transform={`translate(${lx}, ${ly})`}
            style={{
              animation: `skyLanternRise ${milestone >= 10 ? 4.4 : 6.2}s ease-out ${delay}s infinite`,
            }}
          >
            <circle cx="0" cy="0" r="14" fill="url(#q4-fire)" opacity="0.55" />
            <rect x="-5" y="-7" width="10" height="13" rx="3" fill="#ffdf82" stroke="#c96f28" strokeWidth="1.2" />
          </g>
        ))}
      </g>
    )}

    {showSpellFx && (
      <g transform="translate(210, 150)" style={{ animation: 'spellFly 0.52s ease-out forwards' }}>
        <circle cx="0" cy="0" r="22" fill="#ffe896" opacity="0.7" />
      </g>
    )}
  </svg>
);
