import Dexie, { type Table } from 'dexie';
import type {
  AppSettings,
  DailyQuestState,
  ReviewRecord,
  ShangHeroBackup,
  VocabCard,
  WordCard,
} from '../types/shanghero';
import { STARTER_CARDS } from '../data/starterCards';

export const DEFAULT_SETTINGS: AppSettings = {
  id: 'main',
  newCardsPerDay: 10,
  phraseDirection: 'en-to-zh',
  showToneColors: true,
  sfxEnabled: true,
  ambienceEnabled: true,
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

function normalizeLookupKey(text: string): string {
  return text.replace(/[\s，。！？、,.!?;:：；"'“”‘’()（）…\-]/g, '').trim();
}

function stripMarkdownFences(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenced) return fenced[1].trim();
  return trimmed;
}

export async function importBackupOrBatch(rawText: string): Promise<{
  mode: 'backup' | 'batch';
  importedCards: number;
  addedCount: number;
  updatedCount: number;
}> {
  const cleaned = stripMarkdownFences(rawText);
  const parsed = JSON.parse(cleaned);

  // Full ShangHero backup restore
  if (parsed && parsed.app === 'shanghero' && Array.isArray(parsed.cards)) {
    await db.transaction('rw', db.cards, db.reviews, db.settings, async () => {
      await db.cards.bulkPut(parsed.cards);
      if (Array.isArray(parsed.reviews)) {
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
    return {
      mode: 'backup',
      importedCards: parsed.cards.length,
      addedCount: parsed.cards.length,
      updatedCount: 0,
    };
  }

  // Batch array (or single object) of mixed Words & Phrases
  const rawList: Record<string, unknown>[] = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.cards)
      ? parsed.cards
      : parsed && typeof parsed === 'object'
        ? [parsed]
        : [];

  if (rawList.length === 0) {
    throw new Error('No valid flashcards found. Paste a JSON array of cards.');
  }

  // Build lookup of existing cards so re-adding a card updates it & keeps its FSRS progress!
  const existingCards = await db.cards.toArray();
  const existingWords = new Map<string, string>();
  const existingPhrases = new Map<string, string>();
  for (const c of existingCards) {
    if (c.type === 'word') existingWords.set(normalizeLookupKey(c.hanzi), c.id);
    else existingPhrases.set(normalizeLookupKey(c.chinese), c.id);
  }

  const today = new Date().toISOString().slice(0, 10);
  let addedCount = 0;
  let updatedCount = 0;

  const normalized: VocabCard[] = rawList.map((item, i) => {
    const isPhrase =
      item.type === 'phrase' ||
      (typeof item.chinese === 'string' && typeof item.english === 'string' && !item.hanzi && !item.char);

    if (isPhrase) {
      const chinese = String(item.chinese ?? '').trim();
      const pinyin = String(item.pinyin ?? '').trim();
      const english = String(item.english ?? '').trim();
      if (!chinese || !english) {
        throw new Error(`Phrase #${i + 1} is missing "chinese" or "english".`);
      }

      const key = normalizeLookupKey(chinese);
      const matchedId = existingPhrases.get(key);
      if (matchedId) updatedCount++;
      else addedCount++;

      const id = matchedId || (typeof item.id === 'string' && item.id) || `phrase-import-${Date.now()}-${i}`;
      const rawDialogue = Array.isArray(item.dialogue) ? item.dialogue : [];
      const dialogue: [
        { speaker: string; hanzi: string; pinyin: string; english: string },
        { speaker: string; hanzi: string; pinyin: string; english: string },
      ] =
        rawDialogue.length >= 2
          ? [rawDialogue[0], rawDialogue[1]]
          : [
              { speaker: 'A', hanzi: chinese, pinyin, english },
              { speaker: 'B', hanzi: '好的！', pinyin: 'Hǎo de!', english: 'Got it!' },
            ];

      return {
        id,
        type: 'phrase',
        chinese,
        pinyin,
        english,
        tags: Array.isArray(item.tags) ? (item.tags as string[]) : ['imported'],
        breakdown: Array.isArray(item.breakdown)
          ? (item.breakdown as { hanzi: string; pinyin: string; meaning: string }[])
          : [],
        usage: String(item.usage ?? '').trim(),
        dialogue,
        createdAt: typeof item.createdAt === 'string' ? item.createdAt : today,
      };
    }

    // Word / Character card (also gracefully accepts char/components/word/sentence aliases!)
    const hanzi = String(item.hanzi ?? item.char ?? '').trim();
    const pinyin = String(item.pinyin ?? '').trim();
    const meaning = String(item.meaning ?? item.english ?? '').trim();
    if (!hanzi || !meaning) {
      throw new Error(`Word #${i + 1} is missing "hanzi" or "meaning".`);
    }

    const key = normalizeLookupKey(hanzi);
    const matchedId = existingWords.get(key);
    if (matchedId) updatedCount++;
    else addedCount++;

    const id = matchedId || (typeof item.id === 'string' && item.id) || `word-import-${Date.now()}-${i}`;
    const rawChars = Array.isArray(item.characters)
      ? item.characters
      : Array.isArray(item.components)
        ? item.components
        : [];
    const compound = (item.compound ?? item.word) as
      | { hanzi: string; pinyin: string; meaning: string }
      | undefined;
    const example = (item.example ?? item.sentence) as
      | { hanzi: string; pinyin: string; english: string }
      | undefined;

    return {
      id,
      type: 'word',
      hanzi,
      pinyin,
      meaning,
      tags: Array.isArray(item.tags) ? (item.tags as string[]) : ['imported'],
      characters: rawChars as WordCard['characters'],
      story: String(item.story ?? '').trim(),
      compound,
      example,
      note: item.note ? String(item.note).trim() : undefined,
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : today,
    };
  });

  await db.cards.bulkPut(normalized);
  return {
    mode: 'batch',
    importedCards: normalized.length,
    addedCount,
    updatedCount,
  };
}
