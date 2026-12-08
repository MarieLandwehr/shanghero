import React, { useEffect, useRef } from 'react';
import type { VillageStage } from '../types/shanghero';
import { mediaUrl } from '../engine/offlineMediaCache';

interface VillageSceneProps {
  stage: VillageStage;
  celebrating?: boolean;
  dueCount: number;
}

const STAGE_META: Record<
  VillageStage,
  {
    label: string;
    moodLine: string;
    video: string;
    poster: string;
  }
> = {
  0: {
    label: 'Sunlit Sanctuary',
    moodLine: 'Peace and golden sunlight reign across the kingdom.',
    video: 'media/village/stage-0.mp4',
    poster: 'media/village/stage-0-poster.webp',
  },
  1: {
    label: 'Whispering Dusk',
    moodLine: 'Something seems to be threatening the kingdom—can you help them?',
    video: 'media/village/stage-1.mp4',
    poster: 'media/village/stage-1-poster.webp',
  },
  2: {
    label: 'Twilight Mist',
    moodLine: 'Something seems to be threatening the kingdom—can you help them?',
    video: 'media/village/stage-2.mp4',
    poster: 'media/village/stage-2-poster.webp',
  },
  3: {
    label: 'Looming Shadow',
    moodLine: 'A dark threat looms over the kingdom—can you help save them?',
    video: 'media/village/stage-3.mp4',
    poster: 'media/village/stage-3-poster.webp',
  },
};

export function getVillageStageInfo(stage: VillageStage) {
  return STAGE_META[stage];
}

export const VillageScene: React.FC<VillageSceneProps> = ({
  stage,
  celebrating = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const meta = STAGE_META[stage];

  // Ensure smooth muted autoplay whenever stage video changes
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.load();
    v.play().catch(() => {});
  }, [stage]);

  // Delicate 60fps floating motes / fireflies / celebration petals layered lightly over the video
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

    const count = celebrating ? 42 : 18;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * 480,
      y: Math.random() * 860,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.35) * 0.32,
      vy: celebrating ? -0.42 - Math.random() * 0.55 : -0.14 - Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random(),
    }));

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (const pt of particles) {
        pt.phase += 0.022;
        pt.x += pt.vx + Math.sin(pt.phase) * 0.24;
        pt.y += pt.vy;

        if (pt.y < -12) pt.y = h + 12;
        if (pt.y > h + 12) pt.y = -12;
        if (pt.x < -12) pt.x = w + 12;
        if (pt.x > w + 12) pt.x = -12;

        const alpha = 0.22 + Math.sin(pt.phase * 1.4) * 0.24;

        if (celebrating) {
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.phase);
          ctx.fillStyle =
            pt.hue > 0.5
              ? `rgba(255, 228, 138, ${alpha + 0.25})`
              : `rgba(255, 194, 178, ${alpha + 0.2})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.r * 1.65, pt.r * 0.85, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (stage === 0) {
          ctx.fillStyle = `rgba(255, 244, 196, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (stage === 1) {
          ctx.fillStyle = `rgba(255, 214, 134, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle =
            pt.hue > 0.5
              ? `rgba(182, 146, 255, ${alpha})`
              : `rgba(130, 236, 204, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [stage, celebrating]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        background: '#13211d',
      }}
    >
      {/* Instant Poster Frame underneath so there is zero blank flash on stage switch */}
      <img
        src={mediaUrl(meta.poster)}
        alt={meta.label}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Full-bleed Looping 9:16 Village Video (muted for cohesive Web Audio soundscape) */}
      <video
        ref={videoRef}
        key={meta.video}
        src={mediaUrl(meta.video)}
        poster={mediaUrl(meta.poster)}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Subtle Ambient Particle Overlay */}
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

      {/* Subtle Top & Bottom Cinematic Vignettes for crisp text readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(11,19,16,0.52) 0%, rgba(11,19,16,0) 20%, rgba(11,19,16,0) 64%, rgba(11,19,16,0.78) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
