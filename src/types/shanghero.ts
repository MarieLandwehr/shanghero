import type { Card as FSRSCard } from 'ts-fsrs';

export type CardType = 'word' | 'phrase';

export interface RadicalPart {
  part: string;
  meaning: string;
}

export interface CharacterPart {
  char: string;
  pinyin: string;
  meaning: string;
  radicals?: RadicalPart[];
  story?: string;
}

export interface WordCard {
  id: string;
  type: 'word';
  hanzi: string;
  pinyin: string;
  meaning: string;
  tags: string[];
  characters: CharacterPart[];
  story: string;
  compound?: {
    hanzi: string;
    pinyin: string;
    meaning: string;
  };
  example?: {
    hanzi: string;
    pinyin: string;
    english: string;
  };
  note?: string;
  createdAt: string;
}

export interface DialogueLine {
  speaker: string;
  hanzi: string;
  pinyin: string;
  english: string;
}

export interface PhraseCard {
  id: string;
  type: 'phrase';
  chinese: string;
  pinyin: string;
  english: string;
  tags: string[];
  breakdown: {
    hanzi: string;
    pinyin: string;
    meaning: string;
  }[];
  usage: string;
  dialogue: [DialogueLine, DialogueLine];
  createdAt: string;
}

export type VocabCard = WordCard | PhraseCard;

export interface ReviewRecord {
  cardId: string;
  fsrs: FSRSCard;
  /** Number of times missed in the current learning day/session */
  sessionMisses: number;
  /** Total lifetime reviews */
  totalReviews: number;
  /** Total lifetime lapses */
  totalLapses: number;
  /** Date string YYYY-MM-DD when card was first introduced (for new-card cap tracking) */
  introducedDate?: string;
  lastReviewedAt?: string;
}

export type QuestId = 'foe' | 'hamlet' | 'lantern' | 'festival';

export interface DailyQuestState {
  /** YYYY-MM-DD local date */
  date: string;
  questId: QuestId;
  /** Has user watched the full-screen arrival intro today? */
  introSeen: boolean;
  /** Total cards scheduled for today's quest at start (or dynamically grown) */
  totalTarget: number;
  /** Passing reviews completed today toward the quest */
  completedCount: number;
  /** Highest 10% milestone reached (0..10) */
  milestoneReached: number;
  /** True once today's quest finale has been conquered */
  victoryAchieved: boolean;
  /** True once user dismissed the post-victory celebration back to village */
  celebrationSeen: boolean;
  /** Card IDs currently queued in today's active session */
  activeQueueIds: string[];
  /** Card IDs missed at least once in the current round (must be passed cleanly) */
  missedInRoundIds: string[];
  /** Extra cards pulled in Extra Training mode */
  extraCardsCompleted: number;
}

export interface AppSettings {
  id: 'main';
  newCardsPerDay: number;
  phraseDirection: 'en-to-zh' | 'zh-to-en';
  showToneColors: boolean;
  sfxEnabled: boolean;
  ambienceEnabled: boolean;
  ttsRate: number;
  /** Due thresholds for Village Stage 1, 2, 3 */
  stageThresholds: {
    dusk: number; // >= 1
    twilight: number; // default 16
    shadow: number; // default 41
  };
  lastQuestId?: QuestId;
  streakDays: number;
  lastCompletedDate?: string;
  totalQuestsCompleted: number;
}

export type VillageStage = 0 | 1 | 2 | 3;

export type StudyGrade = 'again' | 'hard' | 'good' | 'easy';

export interface ShangHeroBackup {
  app: 'shanghero';
  schemaVersion: 1;
  exportedAt: string;
  settings: AppSettings;
  cards: VocabCard[];
  reviews: ReviewRecord[];
}
