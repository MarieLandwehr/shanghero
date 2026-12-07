export type ToneNumber = 1 | 2 | 3 | 4 | 5;

const TONE_MAP: Record<string, ToneNumber> = {
  ā: 1, ē: 1, ī: 1, ō: 1, ū: 1, ǖ: 1, Ā: 1, Ē: 1, Ī: 1, Ō: 1, Ū: 1,
  á: 2, é: 2, í: 2, ó: 2, ú: 2, ǘ: 2, Á: 2, É: 2, Í: 2, Ó: 2, Ú: 2,
  ǎ: 3, ě: 3, ǐ: 3, ǒ: 3, ǔ: 3, ǚ: 3, Ǎ: 3, Ě: 3, Ǐ: 3, Ǒ: 3, Ǔ: 3,
  à: 4, è: 4, ì: 4, ò: 4, ù: 4, ǜ: 4, À: 4, È: 4, Ì: 4, Ò: 4, Ù: 4,
};

export function detectSyllableTone(syllable: string): ToneNumber {
  for (const ch of syllable) {
    if (TONE_MAP[ch]) return TONE_MAP[ch];
  }
  return 5;
}

/**
 * Storybook-harmonized 4-tone colors designed for crisp legibility on warm parchment cards.
 */
export function getToneColorClass(tone: ToneNumber, enabled: boolean): string {
  if (!enabled) return 'tone-off';
  switch (tone) {
    case 1:
      return 'tone-1'; // Muted coral / cinnabar
    case 2:
      return 'tone-2'; // Warm amber gold
    case 3:
      return 'tone-3'; // Forest sage emerald
    case 4:
      return 'tone-4'; // Twilight sapphire blue
    default:
      return 'tone-5'; // Soft warm slate
  }
}

export interface PinyinToken {
  text: string;
  tone: ToneNumber;
  isWord: boolean;
}

/**
 * Splits a Pinyin string into syllables / punctuation with tone annotations.
 * Splits multi-syllable joined pinyin (e.g. "shénhuà") by tone-bearing vowel boundaries.
 */
export function tokenizePinyin(pinyin: string): PinyinToken[] {
  const parts = pinyin.split(/(\s+|[.,!?;:/…—()'"‘’“”]+)/g).filter(Boolean);
  const tokens: PinyinToken[] = [];

  for (const part of parts) {
    if (/^[\s.,!?;:/…—()'"‘’“”]+$/.test(part)) {
      tokens.push({ text: part, tone: 5, isWord: false });
      continue;
    }

    // Split compound pinyin like "shénhuà" or "Zhōngguó" into approximate syllables
    const syllables = splitJoinedPinyin(part);
    for (const syl of syllables) {
      tokens.push({ text: syl, tone: detectSyllableTone(syl), isWord: true });
    }
  }
  return tokens;
}

const PINYIN_SYLLABLE_RE =
  /(?:zh|ch|sh|[bpmfdtnlgkhjqxzcsryw])?(?:iang|iong|uang|ueng|ang|eng|ing|ong|iao|iou|uai|uei|ian|uan|üan|ia|ie|ua|uo|üe|ai|ei|ao|ou|an|en|in|un|ün|er|[aeiouvüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+[ng]?)/gi;

function splitJoinedPinyin(word: string): string[] {
  // Normalize diacritics temporarily to split cleanly, or fall back to vowel-cluster split
  if (word.includes("'")) {
    return word.split("'").flatMap((chunk, idx) =>
      idx === 0 ? splitJoinedPinyin(chunk) : ["'", ...splitJoinedPinyin(chunk)]
    );
  }
  const stripped = word
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  const matches = stripped.match(PINYIN_SYLLABLE_RE);
  if (!matches || matches.join('').length !== stripped.length) {
    return [word];
  }

  // Re-slice original accented string using matched lengths
  const result: string[] = [];
  let cursor = 0;
  for (const m of matches) {
    result.push(word.slice(cursor, cursor + m.length));
    cursor += m.length;
  }
  return result.length > 0 ? result : [word];
}

export function isChineseChar(ch: string): boolean {
  return /[\u4e00-\u9fff]/.test(ch);
}
