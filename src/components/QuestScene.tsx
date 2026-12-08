import React, { useEffect, useRef, useState } from 'react';
import { FastForward } from 'lucide-react';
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

export function getHamletPauseImage(bucket: number): string {
  if (bucket <= 0) return mediaUrl('media/quest-hamlet/pause-opening.webp');
  if (bucket >= 9) return mediaUrl('media/quest-hamlet/pause-step-10.webp');
  const stepNum = bucket + 1;
  return mediaUrl(`media/quest-hamlet/pause-step-${stepNum}.webp`);
}

interface QuestSceneProps {
  questId: QuestId;
  phase: QuestVisualPhase;
  progressPct: number;
  milestone: number;
  hitPulse: number;
  missPulse: number;
  remainingCards: number;
  hamletQueue: HamletClipId[];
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
  remainingCards,
  hamletQueue,
  hamletSettledBucket,
  onHamletClipEnded,
  onArrivalEnded,
  onContinueFromVictory,
}) => {
  const quest = QUESTS[questId];
  const isHamletVideo = questId === 'hamlet';
  const isFoeArt = questId === 'foe';
  const uses16x9Stage = isHamletVideo || isFoeArt;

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
    const t = window.setTimeout(() => setShowSpellFx(false), 560);
    return () => window.clearTimeout(t);
  }, [hitPulse]);

  useEffect(() => {
    if (missPulse === 0) return;
    setShowMissFx(true);
    const t = window.setTimeout(() => setShowMissFx(false), 540);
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
        height: isFullscreen ? '100%' : uses16x9Stage ? 'auto' : '37%',
        aspectRatio: !isFullscreen && uses16x9Stage ? '16 / 9' : undefined,
        minHeight: isFullscreen ? '100%' : uses16x9Stage ? '210px' : '215px',
        flexShrink: 0,
        overflow: 'hidden',
        background: '#121c18',
        transition:
          'height 0.72s cubic-bezier(0.22, 1, 0.36, 1), min-height 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
        borderBottom: isFullscreen ? 'none' : '1px solid rgba(196, 154, 78, 0.3)',
        boxShadow: isFullscreen ? 'none' : '0 6px 20px rgba(0, 0, 0, 0.38)',
      }}
    >
      {/* =================================================================
          QUEST 2: INSECT VILLAGE FESTIVAL — MULTI-STEP VIDEO PIPELINE
         ================================================================= */}
      {isHamletVideo ? (
        <div
          className={showMissFx ? 'anim-shake' : ''}
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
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

          {phase === 'active' && (
            <>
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
              {showSpellFx && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'radial-gradient(circle at 50% 55%, rgba(255, 232, 148, 0.32) 0%, rgba(255, 232, 148, 0) 68%)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </>
          )}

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
      ) : isFoeArt ? (
        /* =================================================================
           QUEST 1: THE BRAMBLE GOLEM — REAL LAYERED ART + 60FPS BOSS FX!
           ================================================================= */
        <BrambleGolemArena
          phase={phase}
          progressPct={progressPct}
          milestone={milestone}
          hitPulse={hitPulse}
          missPulse={missPulse}
          showSpellFx={showSpellFx}
          showMissFx={showMissFx}
        />
      ) : (
        /* Fallback scenes for Quests 3 & 4 */
        <div
          className={showMissFx ? 'anim-shake' : ''}
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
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

      {/* ACTIVE HUD: Whisper-thin progress/HP bar + tiny pill (zero clutter over the artwork!) */}
      {phase === 'active' && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              padding: '4px 10px',
              borderRadius: '999px',
              background: 'rgba(15, 24, 20, 0.58)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              color: '#f8eed6',
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.02em',
              pointerEvents: 'none',
            }}
          >
            {isFoeArt
              ? `HP ${Math.max(0, Math.round(100 - progressPct))}% · ${remainingCards} left`
              : remainingCards === 0
                ? '100%'
                : `${Math.round(progressPct)}% · ${remainingCards} left`}
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'rgba(12, 18, 15, 0.5)',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                height: '100%',
                width: isFoeArt
                  ? `${Math.max(0, 100 - progressPct)}%`
                  : `${Math.min(100, Math.max(0, progressPct))}%`,
                background: isFoeArt
                  ? 'linear-gradient(90deg, #9f6cff, #5fe8cf)'
                  : `linear-gradient(90deg, ${quest.accentColor}, #ffe58a)`,
                transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>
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
              : 'linear-gradient(180deg, rgba(11,18,16,0.5) 0%, rgba(11,18,16,0.08) 45%, rgba(11,18,16,0.82) 100%)',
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
            <div style={{ maxWidth: '340px', marginTop: 'auto', marginBottom: '22px' }}>
              <h1
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: '29px',
                  color: '#fff6de',
                  textShadow: '0 4px 24px rgba(0,0,0,0.85)',
                }}
              >
                {quest.title}
              </h1>
              <p
                style={{
                  margin: '10px 0 0',
                  fontSize: '14.5px',
                  lineHeight: 1.5,
                  color: 'rgba(250, 242, 224, 0.92)',
                  textShadow: '0 2px 12px rgba(0,0,0,0.85)',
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
            <FastForward size={13} /> Tap to begin right away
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
              : 'linear-gradient(180deg, rgba(16,28,22,0.18) 0%, rgba(16,28,22,0.08) 45%, rgba(14,24,20,0.88) 100%)',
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
              {!isHamletVideo && (
                <p
                  style={{
                    margin: 0,
                    maxWidth: '320px',
                    fontSize: '14.5px',
                    lineHeight: 1.5,
                    color: 'rgba(255, 248, 230, 0.9)',
                  }}
                >
                  {quest.victoryLine}
                </p>
              )}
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
 * QUEST 1: THE BRAMBLE GOLEM — REAL TWILIGHT RUNE CIRCLE + ANIMATED SPRITES
 * ===================================================================== */
const BrambleGolemArena: React.FC<{
  phase: QuestVisualPhase;
  progressPct: number;
  milestone: number;
  hitPulse: number;
  missPulse: number;
  showSpellFx: boolean;
  showMissFx: boolean;
}> = ({ phase, progressPct, milestone, hitPulse, showSpellFx, showMissFx }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<
    { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; color: string; r: number }[]
  >([]);
  const prevMilestoneRef = useRef(milestone);
  const [showShockwave, setShowShockwave] = useState(false);

  const isDamaged = progressPct >= 50 || milestone >= 5;
  const isVictory = phase === 'victory';

  // Spawn spell impact sparks on every passed card & bigger shockwave on every 10% milestone!
  useEffect(() => {
    if (hitPulse === 0) return;
    const isCritical = milestone > prevMilestoneRef.current;
    prevMilestoneRef.current = milestone;

    const canvas = canvasRef.current;
    const cx = (canvas?.clientWidth ?? 412) * 0.5;
    const cy = (canvas?.clientHeight ?? 232) * (phase === 'active' ? 0.48 : 0.44);

    const count = isCritical ? 34 : 18;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (isCritical ? 1.8 : 1.1) + Math.random() * (isCritical ? 4.2 : 2.8);
      sparksRef.current.push({
        x: cx + (Math.random() - 0.5) * 26,
        y: cy + (Math.random() - 0.5) * 26,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        life: 0,
        maxLife: 24 + Math.random() * 22,
        color: i % 2 === 0 ? '#78f5dc' : '#ffe68a',
        r: (isCritical ? 2.6 : 1.9) + Math.random() * 2.2,
      });
    }

    if (isCritical) {
      setShowShockwave(true);
      const t = window.setTimeout(() => setShowShockwave(false), 650);
      return () => window.clearTimeout(t);
    }
  }, [hitPulse, milestone, phase]);

  // Spawn massive golden firefly explosion on Victory Banishment!
  useEffect(() => {
    if (!isVictory) return;
    const canvas = canvasRef.current;
    const cx = (canvas?.clientWidth ?? 412) * 0.5;
    const cy = (canvas?.clientHeight ?? 760) * 0.42;

    const timer = window.setTimeout(() => {
      for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.8 + Math.random() * 3.8;
        sparksRef.current.push({
          x: cx + (Math.random() - 0.5) * 70,
          y: cy + (Math.random() - 0.5) * 90,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          life: 0,
          maxLife: 65 + Math.random() * 60,
          color: i % 3 === 0 ? '#8ef5d8' : '#ffe588',
          r: 2.2 + Math.random() * 3.4,
        });
      }
    }, 520);

    return () => window.clearTimeout(timer);
  }, [isVictory]);

  // 60fps ambient twilight motes + dynamic combat sparks Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 26 }, () => ({
      x: Math.random() * 440,
      y: Math.random() * 760,
      r: 1.2 + Math.random() * 2.2,
      vy: -0.22 - Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.5,
    }));

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Ambient drifting rune fireflies
      for (const m of motes) {
        m.phase += 0.028;
        m.x += Math.sin(m.phase) * 0.32;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        const a = 0.25 + Math.sin(m.phase * 1.4) * 0.28;
        ctx.fillStyle =
          isVictory || m.isGold
            ? `rgba(255, 232, 146, ${a + (isVictory ? 0.25 : 0)})`
            : `rgba(116, 240, 214, ${a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Active spell & banishing sparks
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life++;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.97;
        const t = 1 - s.life / s.maxLife;
        if (t <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = t;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * t, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isVictory]);

  const spriteAnimClass = isVictory
    ? 'anim-golem-banish'
    : phase === 'arrival'
      ? 'anim-golem-arrive'
      : showSpellFx
        ? 'anim-golem-recoil'
        : showMissFx
          ? 'anim-golem-dodge'
          : 'anim-golem-hover';

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* Twilight Rune Circle Backdrop */}
      <img
        src={mediaUrl('media/quest-foe/arena-bg.webp')}
        alt="Mystic Rune Circle at Twilight"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 58%',
          animation: phase === 'arrival' ? 'kenBurnsSlow 3.5s ease-out forwards' : undefined,
          filter: isVictory ? 'brightness(1.16) saturate(1.12)' : undefined,
          transition: 'filter 1.2s ease',
        }}
      />

      {/* Glowing Arcane Rune Ring illuminating on the stone floor */}
      <div
        className="anim-aura"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: phase === 'active' ? '6%' : '26%',
          width: phase === 'active' ? '52%' : '76%',
          height: phase === 'active' ? '22%' : '14%',
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background: isVictory
            ? 'radial-gradient(ellipse, rgba(255, 232, 144, 0.62) 0%, rgba(120, 240, 210, 0.2) 55%, transparent 78%)'
            : isDamaged
              ? 'radial-gradient(ellipse, rgba(114, 245, 220, 0.5) 0%, rgba(178, 120, 255, 0.24) 55%, transparent 78%)'
              : 'radial-gradient(ellipse, rgba(114, 245, 220, 0.32) 0%, rgba(154, 108, 245, 0.16) 55%, transparent 78%)',
          pointerEvents: 'none',
          transition: 'background 0.8s ease',
        }}
      />

      {/* Dynamic Soft Ground Shadow beneath the floating Golem */}
      {!isVictory && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: phase === 'active' ? '10%' : '29%',
            width: phase === 'active' ? '26%' : '42%',
            height: phase === 'active' ? '9%' : '5%',
            transform: 'translateX(-50%)',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(8, 14, 12, 0.62) 0%, transparent 72%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* THE BRAMBLE GOLEM SPRITE (Seamless Full-HP -> Damaged transition at 50%!) */}
      <div
        key={showSpellFx ? `hit-${hitPulse}` : showMissFx ? `miss-${phase}` : `idle-${phase}`}
        className={spriteAnimClass}
        style={{
          position: 'absolute',
          left: '50%',
          top: phase === 'active' ? '48%' : '42%',
          width: phase === 'active' ? '46%' : '78%',
          height: phase === 'active' ? '86%' : '46%',
          marginLeft: phase === 'active' ? '-23%' : '-39%',
          marginTop: phase === 'active' ? '-43%' : '-23%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {/* Intact Full-HP Golem (0% - 49%) */}
        <img
          src={mediaUrl('media/quest-foe/golem-full.webp')}
          alt="The Bramble Golem"
          style={{
            position: 'absolute',
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            opacity: isDamaged ? 0 : 1,
            transition: 'opacity 0.65s ease',
            filter: 'drop-shadow(0 8px 18px rgba(10, 20, 18, 0.55))',
          }}
        />

        {/* Cracked / Damaged Golem (50% - 100%) */}
        <img
          src={mediaUrl('media/quest-foe/golem-damaged.webp')}
          alt="Damaged Bramble Golem"
          style={{
            position: 'absolute',
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            opacity: isDamaged ? 1 : 0,
            transition: 'opacity 0.65s ease',
            filter:
              'drop-shadow(0 0 14px rgba(114, 245, 220, 0.45)) drop-shadow(0 8px 18px rgba(10, 20, 18, 0.55))',
          }}
        />
      </div>

      {/* Critical 10% Milestone Shockwave Ring */}
      {showShockwave && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '48%',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            border: '3px solid #ffe794',
            boxShadow: '0 0 24px rgba(120, 245, 220, 0.85)',
            animation: 'shockwaveRing 0.62s ease-out forwards',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Golden Dawn Glow during Victory Banishment */}
      {isVictory && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 42%, rgba(255, 238, 168, 0.42) 0%, rgba(255, 212, 118, 0) 68%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* 60fps Particle & Spell Spark Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

/* =====================================================================
 * FALLBACK SCENES FOR QUESTS 3 & 4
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
