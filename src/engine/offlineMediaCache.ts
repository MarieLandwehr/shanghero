const BASE = import.meta.env.BASE_URL || '/';

export function mediaUrl(relPath: string): string {
  const cleanBase = BASE.endsWith('/') ? BASE : `${BASE}/`;
  const cleanRel = relPath.startsWith('/') ? relPath.slice(1) : relPath;
  return `${cleanBase}${cleanRel}`;
}

export const ALL_OFFLINE_VIDEOS = [
  'media/village/stage-0.mp4',
  'media/village/stage-1.mp4',
  'media/village/stage-2.mp4',
  'media/village/stage-3.mp4',
  'media/quest-hamlet/quest-starts.mp4',
  'media/quest-hamlet/opening.mp4',
  'media/quest-hamlet/step-2.mp4',
  'media/quest-hamlet/step-3.mp4',
  'media/quest-hamlet/step-4.mp4',
  'media/quest-hamlet/step-5.mp4',
  'media/quest-hamlet/step-6.mp4',
  'media/quest-hamlet/step-7.mp4',
  'media/quest-hamlet/step-8.mp4',
  'media/quest-hamlet/step-9.mp4',
  'media/quest-hamlet/step-10.mp4',
  'media/quest-hamlet/celebration.mp4',
  'media/quest-hamlet/celebration-loop.mp4',
  'media/quest-hamlet/quest-finished.mp4',
];

const VIDEO_CACHE_NAME = 'shanghero-video-cache-v1';

/**
 * Quietly pre-caches all village & quest MP4 clips into the browser Cache Storage
 * so Chrome on Google Pixel can play every animation 100% offline.
 */
export async function prewarmOfflineVideos(
  onProgress?: (cached: number, total: number) => void
): Promise<{ cached: number; total: number }> {
  const total = ALL_OFFLINE_VIDEOS.length;
  if (typeof window === 'undefined' || !('caches' in window)) {
    return { cached: 0, total };
  }

  try {
    const cache = await caches.open(VIDEO_CACHE_NAME);
    let cached = 0;

    for (const rel of ALL_OFFLINE_VIDEOS) {
      const url = new URL(mediaUrl(rel), window.location.href).href;
      const existing = await cache.match(url);
      if (existing) {
        cached++;
        onProgress?.(cached, total);
        continue;
      }
      if (!navigator.onLine) continue;
      try {
        const res = await fetch(url);
        if (res.ok) {
          await cache.put(url, res.clone());
          cached++;
          onProgress?.(cached, total);
        }
      } catch {
        // Ignore single clip error while offline
      }
    }
    return { cached, total };
  } catch {
    return { cached: 0, total };
  }
}
