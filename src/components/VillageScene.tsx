import React, { useEffect, useRef } from 'react';
import type { VillageStage } from '../types/shanghero';

interface VillageSceneProps {
  stage: VillageStage;
  celebrating?: boolean;
  dueCount: number;
}

const STAGE_PALETTES: Record<
  VillageStage,
  {
    skyTop: string;
    skyMid: string;
    skyLow: string;
    farHill: string;
    midHill: string;
    nearHill: string;
    meadow: string;
    mistOpacity: number;
    sunOpacity: number;
    threatOpacity: number;
    lanternGlow: number;
    windowGlow: number;
    ambientTint: string;
    label: string;
    moodLine: string;
  }
> = {
  0: {
    skyTop: '#3e7d8b',
    skyMid: '#7cb5a0',
    skyLow: '#f6d692',
    farHill: '#467367',
    midHill: '#2f5d4d',
    nearHill: '#234a39',
    meadow: '#366844',
    mistOpacity: 0.12,
    sunOpacity: 1,
    threatOpacity: 0,
    lanternGlow: 0.25,
    windowGlow: 0.35,
    ambientTint: 'rgba(255, 224, 140, 0.08)',
    label: 'Sunlit Sanctuary',
    moodLine: 'The forest village sings in golden sunlight.',
  },
  1: {
    skyTop: '#2c4a5c',
    skyMid: '#786c74',
    skyLow: '#dca270',
    farHill: '#394c54',
    midHill: '#29443e',
    nearHill: '#1d362d',
    meadow: '#294c38',
    mistOpacity: 0.28,
    sunOpacity: 0.32,
    threatOpacity: 0.35,
    lanternGlow: 0.72,
    windowGlow: 0.75,
    ambientTint: 'rgba(220, 150, 95, 0.1)',
    label: 'Whispering Dusk',
    moodLine: 'Villagers glance nervously toward a shimmer on the ridge.',
  },
  2: {
    skyTop: '#162538',
    skyMid: '#2a3d4f',
    skyLow: '#485263',
    farHill: '#1f2e3b',
    midHill: '#182c2c',
    nearHill: '#122420',
    meadow: '#1a3329',
    mistOpacity: 0.55,
    sunOpacity: 0,
    threatOpacity: 0.72,
    lanternGlow: 0.95,
    windowGlow: 0.95,
    ambientTint: 'rgba(105, 86, 165, 0.14)',
    label: 'Twilight Mist',
    moodLine: 'Mist curls into the valley as villagers duck indoors.',
  },
  3: {
    skyTop: '#0d1424',
    skyMid: '#1d2238',
    skyLow: '#2d2842',
    farHill: '#151c2c',
    midHill: '#112024',
    nearHill: '#0c1a19',
    meadow: '#122420',
    mistOpacity: 0.72,
    sunOpacity: 0,
    threatOpacity: 1,
    lanternGlow: 1,
    windowGlow: 1,
    ambientTint: 'rgba(118, 68, 178, 0.2)',
    label: 'Looming Shadow',
    moodLine: 'A mystical storm looms on the horizon—villagers wait safely inside.',
  },
};

export function getVillageStageInfo(stage: VillageStage) {
  return STAGE_PALETTES[stage];
}

export const VillageScene: React.FC<VillageSceneProps> = ({
  stage,
  celebrating = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const p = STAGE_PALETTES[stage];

  // Real-time 60fps atmospheric particle canvas (pollen, fireflies, celebration petals, mystic embers)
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

    const count = celebrating ? 56 : stage === 0 ? 34 : 38;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * 480,
      y: Math.random() * 820,
      r: 1.4 + Math.random() * 2.8,
      vx: (Math.random() - 0.35) * 0.45,
      vy:
        celebrating
          ? -0.45 - Math.random() * 0.65
          : stage === 0
            ? -0.18 - Math.random() * 0.25
            : -0.25 - Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random(),
    }));

    const render = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const pt of particles) {
        pt.phase += 0.025;
        pt.x += pt.vx + Math.sin(pt.phase) * 0.28;
        pt.y += pt.vy;

        if (pt.y < -12) pt.y = h + 12;
        if (pt.y > h + 12) pt.y = -12;
        if (pt.x < -12) pt.x = w + 12;
        if (pt.x > w + 12) pt.x = -12;

        const alpha = 0.35 + Math.sin(pt.phase * 1.4) * 0.35;

        if (celebrating) {
          // Golden & blossom celebration petals
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.phase);
          ctx.fillStyle =
            pt.hue > 0.5
              ? `rgba(255, 224, 130, ${alpha + 0.2})`
              : `rgba(255, 186, 174, ${alpha + 0.15})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.r * 1.6, pt.r * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (stage === 0) {
          // Sunlit golden pollen motes
          ctx.fillStyle = `rgba(255, 240, 178, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (stage === 1) {
          // Amber dusk fireflies & drifting leaves
          ctx.fillStyle = `rgba(255, 210, 120, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Mystical twilight fireflies & arcane horizon embers
          const isThreat = pt.hue > 0.52;
          ctx.fillStyle = isThreat
            ? `rgba(182, 138, 255, ${alpha * 0.85})`
            : `rgba(126, 232, 198, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Subtle drifting mist ribbon in stages 1-3
      if (stage >= 1) {
        const mistY = h * 0.56 + Math.sin(time * 0.0005) * 10;
        const grad = ctx.createLinearGradient(0, mistY - 50, 0, mistY + 70);
        grad.addColorStop(0, 'rgba(170, 200, 210, 0)');
        grad.addColorStop(0.5, `rgba(170, 200, 215, ${p.mistOpacity * 0.28})`);
        grad.addColorStop(1, 'rgba(170, 200, 210, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, mistY - 50, w, 120);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [stage, celebrating, p.mistOpacity]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        transition: 'background 0.9s ease',
      }}
    >
      {/* Painterly Multi-Layer SVG Forest Village */}
      <svg
        viewBox="0 0 420 760"
        preserveAspectRatio="xMidYMid slice"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <linearGradient id="v-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.skyTop} />
            <stop offset="48%" stopColor={p.skyMid} />
            <stop offset="100%" stopColor={p.skyLow} />
          </linearGradient>

          <radialGradient id="v-sun" cx="76%" cy="22%" r="36%">
            <stop offset="0%" stopColor="#fff6c9" stopOpacity={p.sunOpacity} />
            <stop offset="45%" stopColor="#f8ca70" stopOpacity={p.sunOpacity * 0.45} />
            <stop offset="100%" stopColor="#f8ca70" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="v-threat" cx="50%" cy="32%" r="42%">
            <stop offset="0%" stopColor="#a864ff" stopOpacity={p.threatOpacity * 0.72} />
            <stop offset="45%" stopColor="#42b8a6" stopOpacity={p.threatOpacity * 0.36} />
            <stop offset="100%" stopColor="#1b1433" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="v-lantern-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe58f" stopOpacity={p.lanternGlow} />
            <stop offset="100%" stopColor="#ffaa3b" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="v-brook" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={stage === 0 ? '#7ad1d1' : '#355c68'} />
            <stop offset="100%" stopColor={stage === 0 ? '#429098' : '#1e3942'} />
          </linearGradient>

          <linearGradient id="v-sunbeam" x1="0.8" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#fff3bd" stopOpacity={p.sunOpacity * 0.34} />
            <stop offset="100%" stopColor="#fff3bd" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="420" height="760" fill="url(#v-sky)" />

        {/* Stars in twilight & shadow stages */}
        {stage >= 2 && (
          <g opacity={stage === 3 ? 0.85 : 0.45}>
            {[
              [42, 62, 1.3], [98, 42, 1.8], [154, 84, 1.1], [218, 48, 1.5],
              [286, 70, 1.9], [352, 54, 1.3], [385, 108, 1.2], [72, 128, 1.1],
              [315, 132, 1.4], [182, 118, 1.2],
            ].map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill="#eef5ff" />
            ))}
          </g>
        )}

        {/* Golden Sun & Sunbeams (Stage 0-1) */}
        <rect width="420" height="460" fill="url(#v-sun)" />
        {stage === 0 && (
          <g>
            <polygon points="330,0 420,0 240,460 165,460" fill="url(#v-sunbeam)" />
            <polygon points="260,0 320,0 130,430 85,430" fill="url(#v-sunbeam)" opacity="0.65" />
          </g>
        )}

        {/* Mystical Looming Danger on the Horizon (Stages 1-3) */}
        {stage >= 1 && (
          <g>
            <rect width="420" height="430" fill="url(#v-threat)" className="anim-aura" />
            {/* Distant arcane vortex / spire rising over mountain pass */}
            <g
              transform="translate(210, 210)"
              opacity={stage === 1 ? 0.32 : stage === 2 ? 0.7 : 0.98}
            >
              <path
                d="M-4,75 C-14,15 -34,-35 -8,-108 C4,-60 12,-28 24,-78 C32,-18 14,25 6,75 Z"
                fill="#8e56e8"
                opacity="0.55"
                className="anim-aura"
              />
              <path
                d="M-2,75 C-8,20 -15,-22 0,-92 C12,-30 8,20 3,75 Z"
                fill="#7de8d5"
                opacity="0.45"
              />
              {stage >= 2 && (
                <>
                  <ellipse
                    cx="0"
                    cy="-52"
                    rx={stage === 3 ? 64 : 42}
                    ry={stage === 3 ? 16 : 11}
                    fill="none"
                    stroke="#b98cff"
                    strokeWidth="2.2"
                    strokeDasharray="10 7"
                    opacity="0.7"
                    className="anim-aura"
                  />
                  <ellipse
                    cx="0"
                    cy="-24"
                    rx={stage === 3 ? 44 : 28}
                    ry="9"
                    fill="none"
                    stroke="#6ef0d2"
                    strokeWidth="1.6"
                    opacity="0.6"
                  />
                </>
              )}
            </g>
          </g>
        )}

        {/* Distant Misty Mountain Ridge */}
        <path
          d="M0,335 Q65,245 135,288 Q210,220 295,282 Q360,240 420,295 L420,450 L0,450 Z"
          fill={p.farHill}
        />

        {/* Midground Forest Canopy Hills */}
        <path
          d="M0,395 Q95,335 205,368 Q325,330 420,378 L420,520 L0,520 Z"
          fill={p.midHill}
        />

        {/* Background Ancient Oak & Pine Silhouettes */}
        <g fill={p.nearHill} opacity="0.9">
          {[
            [35, 375, 42], [95, 360, 48], [160, 365, 36],
            [275, 362, 46], [345, 352, 52], [398, 372, 44],
          ].map(([x, y, r], i) => (
            <g key={i} className="anim-sway" style={{ animationDelay: `${i * 0.6}s` }}>
              <rect x={x - 5} y={y} width="10" height="65" rx="3" fill="#2b211a" opacity="0.6" />
              <circle cx={x} cy={y} r={r} />
              <circle cx={x - r * 0.55} cy={y + 12} r={r * 0.72} />
              <circle cx={x + r * 0.55} cy={y + 10} r={r * 0.72} />
            </g>
          ))}
        </g>

        {/* Rolling Village Meadow */}
        <path
          d="M0,455 Q130,425 255,448 Q355,435 420,455 L420,760 L0,760 Z"
          fill={p.meadow}
        />

        {/* Sparkling Forest Brook & Cobblestone Lane */}
        <path
          d="M-10,565 Q120,535 205,568 Q310,602 435,556 L435,595 Q305,642 195,602 Q115,575 -10,605 Z"
          fill="url(#v-brook)"
          opacity="0.82"
        />
        <path
          d="M158,488 Q208,520 198,582 Q188,655 215,760"
          fill="none"
          stroke={stage === 0 ? '#d8c59d' : '#736c5e'}
          strokeWidth="34"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Wooden Footbridge over the brook */}
        <g transform="translate(172, 558)">
          <path d="M-8,12 Q28,-4 64,12" stroke="#69462a" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M-4,2 Q28,-13 60,2" stroke="#8b603b" strokeWidth="3" fill="none" />
          <line x1="6" y1="2" x2="6" y2="11" stroke="#69462a" strokeWidth="2.5" />
          <line x1="28" y1="-4" x2="28" y2="6" stroke="#69462a" strokeWidth="2.5" />
          <line x1="50" y1="2" x2="50" y2="11" stroke="#69462a" strokeWidth="2.5" />
        </g>

        {/* LEFT MÄRCHEN COTTAGE (Timber & Moss Thatched Roof) */}
        <g transform="translate(46, 405)">
          {/* Chimney & cozy smoke (Stage 0-1) */}
          <rect x="78" y="6" width="14" height="32" rx="2" fill="#6b5c4f" />
          {stage <= 1 && (
            <g>
              <circle cx="85" cy="0" r="6" fill="#f5efe4" style={{ animation: 'smokeRise 4s ease-out infinite' }} />
              <circle cx="88" cy="-8" r="8" fill="#f5efe4" style={{ animation: 'smokeRise 4s ease-out 1.4s infinite' }} />
            </g>
          )}
          {/* Cottage Walls */}
          <rect x="14" y="48" width="88" height="58" rx="4" fill={stage === 0 ? '#efe3c6' : '#9c9282'} />
          {/* Half-timber beams */}
          <path d="M14,48 L102,48 M14,76 L102,76 M38,48 L38,106 M78,48 L78,106" stroke="#5c422c" strokeWidth="3.2" />
          {/* Arched door */}
          <path d="M48,106 L48,79 Q58,70 68,79 L68,106 Z" fill="#6d4628" />
          {/* Warm Glowing Windows */}
          <rect x="21" y="56" width="12" height="14" rx="2" fill="#ffcf6e" opacity={p.windowGlow} stroke="#4e3722" strokeWidth="1.8" />
          <rect x="83" y="56" width="12" height="14" rx="2" fill="#ffcf6e" opacity={p.windowGlow} stroke="#4e3722" strokeWidth="1.8" />
          {/* Steep Mossy Thatched Roof */}
          <path d="M2,54 Q58,-8 114,54 Q96,60 58,56 Q20,60 2,54 Z" fill={stage === 0 ? '#8c6239' : '#4f3a29'} />
          <path d="M10,50 Q42,14 78,24 Q48,36 22,52 Z" fill="#4f7c48" opacity="0.58" />
          {/* Stage 2-3 peeking villager silhouette in window */}
          {stage >= 2 && <circle cx="27" cy="64" r="3.2" fill="#3a2819" />}
        </g>

        {/* RIGHT MÄRCHEN COTTAGE (Woodland Bakery / Tower Cottage) */}
        <g transform="translate(262, 392)">
          <rect x="22" y="10" width="13" height="28" rx="2" fill="#695a4e" />
          {stage <= 1 && (
            <circle cx="29" cy="4" r="7" fill="#f7f1e6" style={{ animation: 'smokeRise 4.6s ease-out 0.7s infinite' }} />
          )}
          <rect x="14" y="52" width="96" height="62" rx="5" fill={stage === 0 ? '#f0e2c0' : '#968c7c'} />
          <path d="M14,52 L110,52 M14,82 L110,82 M46,52 L46,114 M82,52 L82,114" stroke="#5b412c" strokeWidth="3.2" />
          <path d="M54,114 L54,84 Q64,74 74,84 L74,114 Z" fill="#6d4628" />
          <rect x="22" y="60" width="16" height="15" rx="3" fill="#ffd173" opacity={p.windowGlow} stroke="#4e3722" strokeWidth="1.8" />
          <rect x="88" y="60" width="15" height="15" rx="3" fill="#ffd173" opacity={p.windowGlow} stroke="#4e3722" strokeWidth="1.8" />
          <path d="M0,58 Q62,-12 124,58 Q94,64 62,60 Q30,64 0,58 Z" fill={stage === 0 ? '#7d5330' : '#473324'} />
          <path d="M62,10 Q95,25 112,54 Q88,48 64,28 Z" fill="#467343" opacity="0.55" />
          {stage >= 2 && <circle cx="95" cy="68" r="3.2" fill="#3a2819" />}
        </g>

        {/* Hanging Village Lantern Posts */}
        {[
          [156, 472],
          [252, 466],
        ].map(([lx, ly], idx) => (
          <g key={idx} transform={`translate(${lx}, ${ly})`}>
            <line x1="0" y1="0" x2="0" y2="48" stroke="#473424" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M0,4 Q10,-2 15,6" stroke="#473424" strokeWidth="2.5" fill="none" />
            <g transform="translate(15, 6)" className="anim-lantern">
              <circle cx="0" cy="8" r="22" fill="url(#v-lantern-halo)" />
              <rect x="-4" y="3" width="8" height="11" rx="3" fill="#ffe48c" stroke="#5c3e1b" strokeWidth="1.4" />
            </g>
          </g>
        ))}

        {/* === LIVING STORYTELLING VILLAGERS === */}
        {/* Stage 0: Lively village — working, singing, children playing! */}
        {stage === 0 && (
          <g>
            {/* Villager 1: Singing / tending flowers near left cottage */}
            <g transform="translate(124, 496)" className="anim-walk">
              <ellipse cx="0" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.22)" />
              <path d="M-7,16 L-5,2 L5,2 L7,16 Z" fill="#c95b48" />
              <circle cx="0" cy="-4" r="5.5" fill="#f6d8b5" />
              <path d="M-6,-5 Q0,-12 6,-5 Z" fill="#4f3523" />
              {/* Musical notes floating up */}
              <text x="8" y="-12" fontSize="11" fill="#fff4bd" className="anim-float">♪</text>
              <text x="17" y="-20" fontSize="9" fill="#ffe294" className="anim-float">♫</text>
            </g>

            {/* Villager 2: Baker/Artisan waving by right cottage */}
            <g transform="translate(298, 492)" className="anim-walk" style={{ animationDelay: '0.4s' }}>
              <ellipse cx="0" cy="18" rx="8" ry="3" fill="rgba(0,0,0,0.22)" />
              <path d="M-7,16 L-5,2 L5,2 L7,16 Z" fill="#3b7864" />
              <circle cx="0" cy="-4" r="5.5" fill="#f6d8b5" />
              <path d="M-6,-6 Q0,-13 6,-6 Z" fill="#d9a441" />
            </g>

            {/* Two Children Playing in the Village Square */}
            <g transform="translate(182, 524)" className="anim-walk" style={{ animationDelay: '0.2s' }}>
              <path d="M-5,12 L-4,2 L4,2 L5,12 Z" fill="#467aa8" />
              <circle cx="0" cy="-3" r="4.3" fill="#f8dbb8" />
            </g>
            <g transform="translate(216, 528)" className="anim-walk" style={{ animationDelay: '0.7s' }}>
              <path d="M-5,12 L-4,2 L4,2 L5,12 Z" fill="#e09a3c" />
              <circle cx="0" cy="-3" r="4.3" fill="#f8dbb8" />
            </g>
            {/* Playful golden butterfly between children */}
            <circle cx="199" cy="512" r="2.6" fill="#fff09c" className="anim-float" />
          </g>
        )}

        {/* Stage 1: Whispering Dusk — Villagers pause and look nervously toward horizon */}
        {stage === 1 && (
          <g>
            <g transform="translate(132, 498)">
              <path d="M-6,16 L-5,2 L5,2 L6,16 Z" fill="#a85242" />
              <circle cx="0" cy="-4" r="5.3" fill="#ebd0ae" />
              <text x="8" y="-11" fontSize="11" fontWeight="800" fill="#ffd98c">?</text>
            </g>
            <g transform="translate(274, 496)">
              <path d="M-6,16 L-5,2 L5,2 L6,16 Z" fill="#326354" />
              <circle cx="0" cy="-4" r="5.3" fill="#ebd0ae" />
              <text x="-13" y="-11" fontSize="11" fontWeight="800" fill="#ffd98c">!</text>
            </g>
          </g>
        )}

        {/* Stage 2: Twilight Mist — One cautious villager peeking near doorway with lantern */}
        {stage === 2 && (
          <g transform="translate(108, 496)">
            <path d="M-5,15 L-4,2 L4,2 L5,15 Z" fill="#6b443b" />
            <circle cx="0" cy="-3" r="4.8" fill="#d9be9e" />
            <circle cx="8" cy="6" r="6" fill="url(#v-lantern-halo)" />
            <circle cx="8" cy="6" r="2.3" fill="#ffe28c" />
          </g>
        )}

        {/* Stage 3: Creeping Luminous Vines along foreground edges while villagers shelter inside */}
        {stage === 3 && (
          <g opacity="0.82">
            <path d="M-5,660 Q55,610 92,650 Q120,685 148,665" stroke="#2c5749" strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M425,650 Q360,605 318,655 Q292,685 268,668" stroke="#2c5749" strokeWidth="6" fill="none" strokeLinecap="round" />
            <circle cx="92" cy="650" r="3.2" fill="#9c7aff" className="anim-aura" />
            <circle cx="318" cy="655" r="3.2" fill="#6ef0d2" className="anim-aura" />
          </g>
        )}

        {/* Post-Victory Celebration Garlands! */}
        {celebrating && (
          <g>
            <path d="M98,448 Q210,486 318,442" stroke="#f5d178" strokeWidth="2.2" fill="none" />
            {[125, 165, 210, 255, 292].map((bx, i) => (
              <polygon
                key={i}
                points={`${bx - 7},${460 + (i === 2 ? 12 : i === 1 || i === 3 ? 7 : 0)} ${bx + 7},${460 + (i === 2 ? 12 : i === 1 || i === 3 ? 7 : 0)} ${bx},${474 + (i === 2 ? 12 : i === 1 || i === 3 ? 7 : 0)}`}
                fill={i % 2 === 0 ? '#f4b856' : '#e67864'}
              />
            ))}
          </g>
        )}

        {/* Framing Foreground Oak Boughs (BotW depth framing) */}
        <path
          d="M-10,0 L110,0 Q75,55 30,78 Q5,92 -10,120 Z"
          fill={stage === 0 ? '#1d3e2f' : '#0f1f1a'}
          opacity="0.85"
        />
        <path
          d="M430,0 L315,0 Q345,52 388,75 Q412,90 430,118 Z"
          fill={stage === 0 ? '#1d3e2f' : '#0f1f1a'}
          opacity="0.85"
        />

        {/* Ambient Stage Color Grading */}
        <rect width="420" height="760" fill={p.ambientTint} />
      </svg>

      {/* Real-time 60fps Particle Canvas */}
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

      {/* Bottom readability vignette for UI overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(13,22,19,0.52) 0%, rgba(13,22,19,0) 24%, rgba(13,22,19,0.12) 60%, rgba(13,22,19,0.88) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
