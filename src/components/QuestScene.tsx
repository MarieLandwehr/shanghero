import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, FastForward } from 'lucide-react';
import type { QuestId } from '../types/shanghero';
import { QUESTS } from '../data/quests';
import { mediaUrl } from '../engine/offlineMediaCache';

export type QuestVisualPhase = 'arrival' | 'active' | 'victory';

export type HamletClipId =
  | 'opening'
  | 'step-2'
  | 'step-3'
  | 'step-4'
  | 'step-5'
  | 'step-6'
  | 'step-7'
  | 'step-8'
  | 'step-9'
  | 'step-10'
  | 'celebration';

const HAMLET_CLIP_VIDEO: Record<HamletClipId, string> = {
  opening: 'media/quest-hamlet/opening.mp4',
  'step-2': 'media/quest-hamlet/step-2.mp4',
  'step-3': 'media/quest-hamlet/step-3.mp4',
  'step-4': 'media/quest-hamlet/step-4.mp4',
  'step-5': 'media/quest-hamlet/step-5.mp4',
  'step-6': 'media/quest-hamlet/step-6.mp4',
  'step-7': 'media/quest-hamlet/step-7.mp4',
  'step-8': 'media/quest-hamlet/step-8.mp4',
  'step-9': 'media/quest-hamlet/step-9.mp4',
  'step-10': 'media/quest-hamlet/step-10.mp4',
  celebration: 'media/quest-hamlet/celebration.mp4',
};

/**
 * Returns the exact pause PNG/WebP to hold after a given bucket (0..9):
 * 0 (<10%): frozen end of Opening ("Opening, nibbled village")
 * 1 (10%):  Pause after step 2
 * 2 (20%):  Pause after step 3
 * ...
 * 8 (80%):  Pause after step 9
 * 9 (90%):  frozen end of Step 10
 */
export function getHamletPauseImage(bucket: number): string {
  if (bucket <= 0) return mediaUrl('media/quest-hamlet/pause-opening.webp');
  if (bucket >= 9) return mediaUrl('media/quest-hamlet/pause-step-10.webp');
  const stepNum = bucket + 1; // bucket 1 -> step 2, ..., bucket 8 -> step 9
  return mediaUrl(`media/quest-hamlet/pause-step-${stepNum}.webp`);
}

interface QuestSceneProps {
  questId: QuestId;
  phase: QuestVisualPhase;
  progressPct: number;
  milestone: number;
  hitPulse: number;
  missPulse: number;
  milestoneBanner: string | null;
  remainingCards: number;
  /** Active sequential clip queue for Quest 2 (Insect Village Festival) */
  hamletQueue: HamletClipId[];
  /** Highest visual bucket currently settled on screen (0..10) */
  hamletSettledBucket: number;
  onHamletClipEnded: (finishedClip: HamletClipId) => void;
  onArrivalEnded: () => void;
  onContinueFromVictory: () => void;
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
  hamletQueue,
  hamletSettledBucket,
  onHamletClipEnded,
  onArrivalEnded,
  onContinueFromVictory,
}) => {
  const quest = QUESTS[questId];
  const isHamletVideo = questId === 'hamlet';
  const [showSpellFx, setShowSpellFx] = useState(false);
  const [showMissFx, setShowMissFx] = useState(false);
  const [victoryVideoEnded, setVictoryVideoEnded] = useState(false);
  const [fadeToVictory, setFadeToVictory] = useState(false);

  const arrivalVideoRef = useRef<HTMLVideoElement | null>(null);
  const arenaVideoRef = useRef<HTMLVideoElement | null>(null);
  const victoryVideoRef = useRef<HTMLVideoElement | null>(null);

  const currentClip = hamletQueue[0] ?? null;

  useEffect(() => {
    if (hitPulse === 0) return;
    setShowSpellFx(true);
    const t = window.setTimeout(() => setShowSpellFx(false), 540);
    return () => window.clearTimeout(t);
  }, [hitPulse]);

  useEffect(() => {
    if (missPulse === 0) return;
    setShowMissFx(true);
    const t = window.setTimeout(() => setShowMissFx(false), 520);
    return () => window.clearTimeout(t);
  }, [missPulse]);

  useEffect(() => {
    if (phase === 'victory') {
      setVictoryVideoEnded(false);
      setFadeToVictory(false);
      window.requestAnimationFrame(() => setFadeToVictory(true));
      if (victoryVideoRef.current) {
        victoryVideoRef.current.currentTime = 0;
        victoryVideoRef.current.play().catch(() => {});
      }
    }
  }, [phase]);

  // Play queued top-arena clip cleanly whenever the head of hamletQueue changes
  useEffect(() => {
    if (!isHamletVideo || phase !== 'active' || !currentClip) return;
    const v = arenaVideoRef.current;
    if (!v) return;
    v.load();
    v.play().catch(() => {});
  }, [isHamletVideo, phase, currentClip]);

  const isFullscreen = phase === 'arrival' || phase === 'victory';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: isFullscreen ? '100%' : isHamletVideo ? 'auto' : '37%',
        aspectRatio: !isFullscreen && isHamletVideo ? '16 / 9' : undefined,
        minHeight: isFullscreen ? '100%' : isHamletVideo ? '210px' : '215px',
        flexShrink: 0,
        overflow: 'hidden',
        background: '#121c18',
        transition:
          'height 0.72s cubic-bezier(0.22, 1, 0.36, 1), min-height 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
        borderBottom: isFullscreen ? 'none' : '2px solid rgba(196, 154, 78, 0.42)',
        boxShadow: isFullscreen ? 'none' : '0 8px 26px rgba(0, 0, 0, 0.55)',
      }}
    >
      {/* =================================================================
          QUEST 2: INSECT VILLAGE FESTIVAL — REAL CINEMATIC VIDEO PIPELINE
         ================================================================= */}
      {isHamletVideo ? (
        <div
          className={showMissFx ? 'anim-shake' : ''}
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
          {/* 1. FULL-SCREEN ARRIVAL: "Insect Village Festival – Quest starts.mp4" */}
          {phase === 'arrival' && (
            <video
              ref={arrivalVideoRef}
              src={mediaUrl('media/quest-hamlet/quest-starts.mp4')}
              poster={mediaUrl('media/quest-hamlet/quest-starts-poster.webp')}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={onArrivalEnded}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          )}

          {/* 2. TOP ARENA SPLIT VIEW: Pause Frame underneath + Sequential MP4 Queue on top */}
          {phase === 'active' && (
            <>
              {/* Static Pause Frame (always visible underneath for zero black flash between clips!) */}
              <img
                src={getHamletPauseImage(hamletSettledBucket)}
                alt="Insect Village Festival"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />

              {/* Active Step / Opening / Celebration Video playing on top */}
              {currentClip && (
                <video
                  ref={arenaVideoRef}
                  key={currentClip}
                  src={mediaUrl(HAMLET_CLIP_VIDEO[currentClip])}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onEnded={() => onHamletClipEnded(currentClip)}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              )}

              {/* Subtle golden shimmer pulse on every passed card */}
              {showSpellFx && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'radial-gradient(circle at 50% 55%, rgba(255, 232, 148, 0.34) 0%, rgba(255, 232, 148, 0) 68%)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </>
          )}

          {/* 3. FULL-SCREEN FINALE: "Insect Village Festival – Quest finished.mp4" */}
          {phase === 'victory' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                opacity: fadeToVictory ? 1 : 0,
                transition: 'opacity 0.9s ease',
              }}
            >
              <video
                ref={victoryVideoRef}
                src={mediaUrl('media/quest-hamlet/quest-finished.mp4')}
                poster={mediaUrl('media/quest-hamlet/quest-finished-poster.webp')}
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={() => setVictoryVideoEnded(true)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
          )}
        </div>
      ) : (
        /* Fallback stylized scenes for Quests 1, 3, 4 until custom videos are uploaded */
        <div
          className={showMissFx ? 'anim-shake' : ''}
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
          {questId === 'foe' && (
            <BrambleGolemArt milestone={milestone} progressPct={progressPct} showSpellFx={showSpellFx} />
          )}
          {questId === 'lantern' && (
            <LanternTreeArt milestone={milestone} showSpellFx={showSpellFx} />
          )}
          {questId === 'festival' && (
            <FestivalPlazaArt milestone={milestone} showSpellFx={showSpellFx} />
          )}
        </div>
      )}

      {/* Playful Miss Badge on "Again" */}
      {showMissFx && phase === 'active' && (
        <div
          style={{
            position: 'absolute',
            top: '54%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(164, 52, 42, 0.88)',
            color: '#fff5e6',
            fontWeight: 800,
            fontSize: '12px',
            pointerEvents: 'none',
            boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
          }}
        >
          Dodged! Back in queue
        </div>
      )}

      {/* ACTIVE HUD: Sleek top progress pill + 10% milestone banner */}
      {phase === 'active' && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '52px',
              right: '12px',
              display: 'flex',
              alignItems: 'center',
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
                <span style={{ opacity: 0.9 }}>
                  {Math.round(progressPct)}% · {remainingCards === 0 ? 'Celebrating!' : `${remainingCards} left`}
                </span>
              </div>
              <div
                style={{
                  height: '5px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.16)',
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
                bottom: '8px',
                left: '12px',
                right: '12px',
                padding: '6px 11px',
                borderRadius: '12px',
                background: 'rgba(18, 30, 25, 0.86)',
                border: '1px solid rgba(246, 206, 107, 0.52)',
                color: '#ffefbf',
                fontSize: '11.5px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 6px 18px rgba(0,0,0,0.45)',
                pointerEvents: 'none',
              }}
            >
              <Sparkles size={13} color="#f6ce6b" style={{ flexShrink: 0 }} />
              <span>{milestoneBanner}</span>
            </div>
          )}
        </>
      )}

      {/* FULL-SCREEN ARRIVAL OVERLAY */}
      {phase === 'arrival' && (
        <div
          onClick={onArrivalEnded}
          style={{
            position: 'absolute',
            inset: 0,
            background: isHamletVideo
              ? 'linear-gradient(180deg, rgba(11,18,16,0.34) 0%, rgba(11,18,16,0) 35%, rgba(11,18,16,0) 70%, rgba(11,18,16,0.72) 100%)'
              : 'linear-gradient(180deg, rgba(11,18,16,0.45) 0%, rgba(11,18,16,0.18) 45%, rgba(11,18,16,0.88) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '50px 24px 36px',
            textAlign: 'center',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              padding: '5px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(246, 206, 107, 0.55)',
              background: 'rgba(17, 29, 25, 0.72)',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.16em',
              color: '#f6ce6b',
            }}
          >
            QUEST STARTS · {quest.badge}
          </div>

          {!isHamletVideo && (
            <div style={{ maxWidth: '340px' }}>
              <h1
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '30px',
                  color: '#fff6de',
                  textShadow: '0 4px 24px rgba(0,0,0,0.75)',
                }}
              >
                {quest.title}
              </h1>
              <p
                style={{
                  margin: '12px 0 0',
                  fontSize: '15px',
                  lineHeight: 1.5,
                  color: 'rgba(250, 242, 224, 0.92)',
                }}
              >
                {quest.arrivalLine}
              </p>
            </div>
          )}

          <div
            className="glass-pill"
            style={{
              padding: '7px 14px',
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: '#f6e7c4',
            }}
          >
            <FastForward size={13} /> Tap to skip intro
          </div>
        </div>
      )}

      {/* FULL-SCREEN VICTORY OVERLAY */}
      {phase === 'victory' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isHamletVideo
              ? 'linear-gradient(180deg, rgba(12,20,16,0.22) 0%, rgba(12,20,16,0) 35%, rgba(12,20,16,0) 68%, rgba(12,20,16,0.82) 100%)'
              : 'linear-gradient(180deg, rgba(16,28,22,0.22) 0%, rgba(16,28,22,0.18) 45%, rgba(14,24,20,0.92) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            padding: '28px 24px 38px',
            textAlign: 'center',
            gap: '12px',
          }}
        >
          {(!isHamletVideo || victoryVideoEnded) && (
            <>
              <div
                style={{
                  padding: '5px 14px',
                  borderRadius: '999px',
                  background: 'rgba(246, 206, 107, 0.24)',
                  border: '1px solid rgba(255, 228, 138, 0.78)',
                  color: '#ffeaad',
                  fontSize: '11.5px',
                  fontWeight: 800,
                  letterSpacing: '0.16em',
                }}
              >
                QUEST FINISHED!
              </div>
              <h1
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '26px',
                  color: '#fff8e3',
                  textShadow: '0 4px 20px rgba(0,0,0,0.75)',
                }}
              >
                {quest.victoryTitle}
              </h1>
            </>
          )}

          <button
            className="btn-hero"
            onClick={onContinueFromVictory}
            style={{
              width: '100%',
              maxWidth: '300px',
              padding: '14px',
              fontSize: '15px',
              opacity: !isHamletVideo || victoryVideoEnded ? 1 : 0.82,
            }}
          >
            Return to Village
          </button>
        </div>
      )}
    </div>
  );
};

/* =====================================================================
 * FALLBACK ILLUSTRATED SCENES FOR QUESTS 1, 3, 4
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
      <path d="M0,185 Q95,120 210,160 Q320,115 420,175 L420,260 L0,260 Z" fill="#18302a" />
      <ellipse cx="210" cy="222" rx="165" ry="32" fill="#234538" />
      {[
        [66, 178, 3], [122, 162, 3], [210, 152, 6], [298, 162, 3], [354, 178, 6],
      ].map(([x, y, req], i) => {
        const lit = milestone >= req;
        return (
          <g key={i} transform={`translate(${x}, ${y})`}>
            <polygon points="-12,26 -8,-22 0,-28 9,-20 12,26" fill="#3a4c49" stroke="#22302d" strokeWidth="1.5" />
            <path d="M0,-14 L0,12 M-5,-4 L5,-4 M-4,5 L4,5" stroke={lit ? '#ffe88a' : '#587872'} strokeWidth="2.2" opacity={lit ? 1 : 0.4} />
          </g>
        );
      })}
      {!defeated ? (
        <g transform={`translate(210, 146) scale(${golemScale})`} className="anim-float">
          {milestone < 8 && (
            <path d="M-54,44 Q-62,-18 -26,-52 Q0,-66 26,-52 Q62,-18 54,44 Q22,56 -54,44 Z" fill={milestone >= 5 ? '#2c4d3f' : '#252138'} stroke="#46355e" strokeWidth="3" />
          )}
          <circle cx="0" cy="0" r={milestone >= 7 ? 38 : 26} fill="url(#q1-core)" className="anim-aura" />
          <polygon points="0,-24 18,0 0,24 -18,0" fill={milestone >= 7 ? '#ffea8c' : '#7cf5d6'} stroke="#ffffff" strokeWidth="2" />
          <circle cx="-13" cy="-22" r="4" fill="#ffe98f" />
          <circle cx="13" cy="-22" r="4" fill="#ffe98f" />
        </g>
      ) : (
        <g transform="translate(210, 146)">
          <circle cx="0" cy="0" r="76" fill="url(#q1-core)" className="anim-aura" />
        </g>
      )}
      {showSpellFx && (
        <g transform="translate(210, 142)" style={{ animation: 'spellFly 0.52s ease-out forwards' }}>
          <circle cx="0" cy="0" r="24" fill="#ffe994" opacity="0.7" />
        </g>
      )}
      <rect x="0" y="256" width={`${Math.max(0, 100 - progressPct)}%`} height="4" fill="#a864ff" opacity="0.6" />
    </svg>
  );
};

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
    <ellipse cx="210" cy="236" rx="190" ry="44" fill="#1e3c30" />
    {milestone >= 9 && <circle cx="210" cy="108" r="102" fill="url(#q3-glow)" opacity="0.45" className="anim-aura" />}
    <path d="M192,208 Q196,155 186,120 L234,120 Q224,155 228,208 Z" fill="#4c3626" />
    <g fill={milestone >= 8 ? '#2f6a4d' : '#1b3d31'}>
      <circle cx="210" cy="94" r="64" />
      <circle cx="148" cy="112" r="46" />
      <circle cx="272" cy="112" r="46" />
    </g>
    {[
      [130, 146, 3], [176, 138, 3], [244, 138, 3],
      [290, 146, 6], [156, 108, 6], [264, 108, 6],
      [210, 74, 8],
    ].map(([lx, ly, req], i) => (
      <g key={i} transform={`translate(${lx}, ${ly})`} className="anim-lantern">
        {milestone >= req && <circle cx="0" cy="6" r="18" fill="url(#q3-glow)" />}
        <rect x="-4.5" y="0" width="9" height="12" rx="3.5" fill={milestone >= req ? '#ffea94' : '#3d4745'} />
      </g>
    ))}
    {showSpellFx && (
      <g transform="translate(210, 118)" style={{ animation: 'spellFly 0.52s ease-out forwards' }}>
        <circle cx="0" cy="0" r="24" fill="#ffe994" opacity="0.7" />
      </g>
    )}
  </svg>
);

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
    <path d="M0,180 Q115,135 210,165 Q315,130 420,175 L420,260 L0,260 Z" fill="#1b3030" />
    <ellipse cx="210" cy="220" rx="185" ry="38" fill="#595a58" />
    {milestone >= 1 && <circle cx="210" cy="206" r="28" fill="url(#q4-fire)" className="anim-aura" />}
    {milestone >= 9 &&
      [110, 168, 218, 268, 318].map((lx, i) => (
        <rect
          key={i}
          x={lx - 5}
          y={128}
          width="10"
          height="13"
          rx="3"
          fill="#ffdf82"
          style={{ animation: `skyLanternRise 5s ease-out ${i * 0.4}s infinite` }}
        />
      ))}
    {showSpellFx && (
      <g transform="translate(210, 150)" style={{ animation: 'spellFly 0.52s ease-out forwards' }}>
        <circle cx="0" cy="0" r="22" fill="#ffe896" opacity="0.7" />
      </g>
    )}
  </svg>
);
