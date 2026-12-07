import Dexie, { type Table } from 'dexie';
import type {
  AppSettings,
  DailyQuestState,
  ReviewRecord,
  ShangHeroBackup,
  VocabCard,
} from '../types/shanghero';
import { STARTER_CARDS } from '../data/starterCards';

export const DEFAULT_SETTINGS: AppSettings = {
  id: 'main',
  newCardsPerDay: 10,
  phraseDirection: 'en-to-zh',
  showToneColors: true,
  sfxEnabled: true,
  ambienceEnabled: false,
  ttsRate: 0.92,
  stageThresholds: {
    dusk: 1,
    twilight: 16,
    shadow: 41,
  },
  streakDays: 0,
  totalQuestsCompleted: 0,
};

class ShangHeroDB extends Dexie {
  cards!: Table<VocabCard, string>;
  reviews!: Table<ReviewRecord, string>;
  dailyQuests!: Table<DailyQuestState, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super('ShangHeroDB');
    this.version(1).stores({
      cards: 'id, type, createdAt',
      reviews: 'cardId, introducedDate, lastReviewedAt',
      dailyQuests: 'date, questId',
      settings: 'id',
    });
  }
}

export const db = new ShangHeroDB();

let initPromise: Promise<void> | null = null;

/**
 * Ensures settings exist and seeds the 119 migrated starter cards on first launch.
 */
export async function initializeDatabase(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      const existingSettings = await db.settings.get('main');
      if (!existingSettings) {
        await db.settings.put(DEFAULT_SETTINGS);
      }
      const cardCount = await db.cards.count();
      if (cardCount === 0) {
        await db.cards.bulkPut(STARTER_CARDS);
      }
    })();
  }
  return initPromise;
}

export async function exportFullBackup(): Promise<ShangHeroBackup> {
  const [settings, cards, reviews] = await Promise.all([
    db.settings.get('main'),
    db.cards.toArray(),
    db.reviews.toArray(),
  ]);
  return {
    app: 'shanghero',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    settings: settings ?? DEFAULT_SETTINGS,
    cards,
    reviews,
  };
}

export async function importBackupOrBatch(rawText: string): Promise<{
  mode: 'backup' | 'batch';
  importedCards: number;
}> {
  const parsed = JSON.parse(rawText);

  // Full ShangHero backup restore
  if (parsed && parsed.app === 'shanghero' && Array.isArray(parsed.cards)) {
    await db.transaction('rw', db.cards, db.reviews, db.settings, async () => {
      await db.cards.bulkPut(parsed.cards);
      if (Array.isArray(parsed.reviews)) {
        // Hydrate Date objects inside fsrs
        const hydrated: ReviewRecord[] = parsed.reviews.map((r: ReviewRecord) => ({
          ...r,
          fsrs: {
            ...r.fsrs,
            due: new Date(r.fsrs.due),
            last_review: r.fsrs.last_review ? new Date(r.fsrs.last_review) : undefined,
          },
        }));
        await db.reviews.bulkPut(hydrated);
      }
      if (parsed.settings) {
        await db.settings.put({ ...DEFAULT_SETTINGS, ...parsed.settings, id: 'main' });
      }
    });
    return { mode: 'backup', importedCards: parsed.cards.length };
  }

  // Batch array of ShangHero VocabCards
  const list: VocabCard[] = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.cards)
      ? parsed.cards
      : [];

  if (list.length === 0) {
    throw new Error('No valid ShangHero cards found in JSON.');
  }

  const normalized: VocabCard[] = list.map((item, i) => {
    const baseId =
      item.id ||
      `${item.type === 'phrase' ? 'phrase' : 'word'}-import-${Date.now()}-${i}`;
    if (item.type === 'phrase') {
      return {
        ...item,
        id: baseId,
        type: 'phrase',
        tags: Array.isArray(item.tags) ? item.tags : ['imported'],
        breakdown: Array.isArray(item.breakdown) ? item.breakdown : [],
        usage: item.usage || '',
        dialogue:
          Array.isArray(item.dialogue) && item.dialogue.length >= 2
            ? [item.dialogue[0], item.dialogue[1]]
            : [
                { speaker: 'A', hanzi: item.chinese, pinyin: item.pinyin, english: item.english },
                { speaker: 'B', hanzi: '好的！', pinyin: 'Hǎo de!', english: 'Got it!' },
              ],
        createdAt: item.createdAt || new Date().toISOString().slice(0, 10),
      };
    }
    return {
      ...item,
      id: baseId,
      type: 'word',
      tags: Array.isArray(item.tags) ? item.tags : ['imported'],
      characters: Array.isArray(item.characters) ? item.characters : [],
      story: item.story || '',
      createdAt: item.createdAt || new Date().toISOString().slice(0, 10),
    };
  });

  await db.cards.bulkPut(normalized);
  return { mode: 'batch', importedCards: normalized.length };
}
