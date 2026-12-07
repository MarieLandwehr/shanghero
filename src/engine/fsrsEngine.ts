import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Rating,
  State,
  type Card as FSRSCard,
  type Grade,
} from 'ts-fsrs';
import type {
  AppSettings,
  DailyQuestState,
  ReviewRecord,
  StudyGrade,
  VillageStage,
  VocabCard,
} from '../types/shanghero';
import { pickNextQuestId } from '../data/quests';

const scheduler = fsrs(
  generatorParameters({
    enable_fuzz: true,
    enable_short_term: true,
    request_retention: 0.9,
  })
);

export function getTodayDateString(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function hydrateFSRSCard(card?: FSRSCard): FSRSCard {
  if (!card) return createEmptyCard(new Date());
  return {
    ...card,
    due: card.due instanceof Date ? card.due : new Date(card.due),
    last_review: card.last_review
      ? card.last_review instanceof Date
        ? card.last_review
        : new Date(card.last_review)
      : undefined,
  };
}

export function isCardDueToday(record: ReviewRecord | undefined, now: Date = new Date()): boolean {
  if (!record) return false;
  const due = hydrateFSRSCard(record.fsrs).due;
  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);
  return due.getTime() <= endOfToday.getTime();
}

export function gradeToRating(grade: StudyGrade): Grade {
  switch (grade) {
    case 'again':
      return Rating.Again;
    case 'hard':
      return Rating.Hard;
    case 'good':
      return Rating.Good;
    case 'easy':
      return Rating.Easy;
  }
}

export function formatIntervalShort(from: Date, to: Date): string {
  const diffMs = Math.max(0, to.getTime() - from.getTime());
  const mins = Math.round(diffMs / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo`;
  const years = (days / 365).toFixed(1).replace(/\.0$/, '');
  return `${years}y`;
}

/**
 * Returns button interval previews (Again / Hard / Good / Easy) taking into
 * account if this card was already missed earlier in the current round.
 */
export function getIntervalPreviews(
  record: ReviewRecord | undefined,
  missedEarlierInRound: boolean,
  now: Date = new Date()
): Record<StudyGrade, string> {
  const baseCard = hydrateFSRSCard(record?.fsrs);
  const outcomes = scheduler.repeat(baseCard, now);

  const hardDue = outcomes[Rating.Hard].card.due;
  const goodDue = outcomes[Rating.Good].card.due;
  const easyDue = outcomes[Rating.Easy].card.due;

  return {
    again: 'This round',
    hard: missedEarlierInRound ? '10m' : formatIntervalShort(now, hardDue),
    good: missedEarlierInRound ? formatIntervalShort(now, hardDue) : formatIntervalShort(now, goodDue),
    easy: missedEarlierInRound ? formatIntervalShort(now, goodDue) : formatIntervalShort(now, easyDue),
  };
}

/**
 * Applies an FSRS review grade. If the card was previously missed in this round
 * and the user now passes it, we gently tighten the resulting interval so they
 * see it sooner for stronger retention.
 */
export function scheduleReview(
  cardId: string,
  existing: ReviewRecord | undefined,
  grade: StudyGrade,
  missedEarlierInRound: boolean,
  now: Date = new Date()
): { updatedRecord: ReviewRecord; requeueInSession: boolean } {
  const today = getTodayDateString(now);
  const baseCard = hydrateFSRSCard(existing?.fsrs);
  const rating = gradeToRating(grade);

  // If missed earlier in the round and passing with Good/Easy, step down effective rating by one notch
  // so FSRS naturally schedules a tighter, stronger-retention review interval.
  let effectiveRating: Grade = rating;
  if (missedEarlierInRound && grade === 'good') {
    effectiveRating = Rating.Hard;
  } else if (missedEarlierInRound && grade === 'easy') {
    effectiveRating = Rating.Good;
  }

  const nextOutcome = scheduler.repeat(baseCard, now)[effectiveRating];
  const nextCard = nextOutcome.card;

  const isAgain = grade === 'again';
  // If user pressed Again, or if it's a first-time re-pass after a miss and they only pressed Hard, keep it in session
  const requeueInSession = isAgain || (missedEarlierInRound && grade === 'hard');

  const updatedRecord: ReviewRecord = {
    cardId,
    fsrs: nextCard,
    sessionMisses: isAgain ? (existing?.sessionMisses ?? 0) + 1 : 0,
    totalReviews: (existing?.totalReviews ?? 0) + 1,
    totalLapses: (existing?.totalLapses ?? 0) + (isAgain ? 1 : 0),
    introducedDate: existing?.introducedDate ?? today,
    lastReviewedAt: now.toISOString(),
  };

  return { updatedRecord, requeueInSession };
}

/** Fisher-Yates shuffle that mixes Word and Phrase cards naturally */
export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Computes today's due reviews + remaining daily new cards up to settings.newCardsPerDay.
 * Shuffles Words and Phrases together while keeping a balanced mix of new words & phrases.
 */
export function buildDailyQueue(
  cards: VocabCard[],
  reviews: ReviewRecord[],
  settings: AppSettings,
  now: Date = new Date()
): {
  dueReviewIds: string[];
  newCardIds: string[];
  combinedQueueIds: string[];
} {
  const today = getTodayDateString(now);
  const reviewMap = new Map(reviews.map((r) => [r.cardId, r]));

  const dueReviewIds: string[] = [];
  const unseenWords: string[] = [];
  const unseenPhrases: string[] = [];
  let introducedTodayCount = 0;

  for (const card of cards) {
    const rec = reviewMap.get(card.id);
    if (rec?.introducedDate === today) {
      introducedTodayCount++;
    }
    if (rec) {
      if (isCardDueToday(rec, now) || rec.fsrs.state === State.Relearning) {
        dueReviewIds.push(card.id);
      }
    } else {
      if (card.type === 'word') unseenWords.push(card.id);
      else unseenPhrases.push(card.id);
    }
  }

  const remainingNewCap = Math.max(0, settings.newCardsPerDay - introducedTodayCount);

  // Interleave unseen words & phrases nicely so every day mixes both card types!
  const newCardIds: string[] = [];
  let wi = 0;
  let pi = 0;
  while (newCardIds.length < remainingNewCap && (wi < unseenWords.length || pi < unseenPhrases.length)) {
    if (wi < unseenWords.length) newCardIds.push(unseenWords[wi++]);
    if (newCardIds.length < remainingNewCap && pi < unseenPhrases.length) {
      newCardIds.push(unseenPhrases[pi++]);
    }
  }

  const combinedQueueIds = shuffleArray([...dueReviewIds, ...newCardIds]);
  return { dueReviewIds, newCardIds, combinedQueueIds };
}

export function computeVillageStage(
  remainingDueCount: number,
  settings: AppSettings
): VillageStage {
  if (remainingDueCount <= 0) return 0;
  if (remainingDueCount >= settings.stageThresholds.shadow) return 3;
  if (remainingDueCount >= settings.stageThresholds.twilight) return 2;
  return 1;
}

export function createDailyQuestState(
  date: string,
  queueIds: string[],
  lastQuestId?: AppSettings['lastQuestId']
): DailyQuestState {
  return {
    date,
    questId: pickNextQuestId(lastQuestId),
    introSeen: false,
    totalTarget: queueIds.length,
    completedCount: 0,
    milestoneReached: 0,
    victoryAchieved: queueIds.length === 0,
    celebrationSeen: queueIds.length === 0,
    activeQueueIds: queueIds,
    missedInRoundIds: [],
    extraCardsCompleted: 0,
  };
}
