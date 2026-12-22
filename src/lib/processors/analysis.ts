import type { FrequencyItem, TextStats } from "./types";

type SegmentData = { segment: string; isWordLike?: boolean };
type SegmenterInstance = { segment(input: string): Iterable<SegmentData> };
type SegmenterConstructor = new (
  locale?: string,
  options?: { granularity: "grapheme" | "word" | "sentence" }
) => SegmenterInstance;

function getSegmenter(
  granularity: "grapheme" | "word" | "sentence"
): SegmenterInstance | null {
  try {
    const IntlWithSeg = Intl as unknown as { Segmenter?: SegmenterConstructor };
    if (typeof IntlWithSeg.Segmenter === "function") {
      return new IntlWithSeg.Segmenter(undefined, { granularity });
    }
  } catch {
    // Fallback to regex/Array.from
  }
  return null;
}

/**
 * Splits a string into user-perceived grapheme clusters (handles emojis, Telugu/Hindi conjuncts).
 */
export function splitGraphemes(text: string): string[] {
  if (!text) return [];
  const segmenter = getSegmenter("grapheme");
  if (segmenter) {
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/**
 * Extracts Unicode-aware words (supports Latin, Telugu, Hindi, CJK, numbers).
 */
export function extractWords(text: string): string[] {
  if (!text.trim()) return [];
  const segmenter = getSegmenter("word");
  if (segmenter) {
    const words: string[] = [];
    for (const seg of segmenter.segment(text)) {
      if (seg.isWordLike) {
        words.push(seg.segment);
      }
    }
    return words;
  }
  const matches = text.match(/[\p{L}\p{N}\p{M}]+(?:['’-][\p{L}\p{N}\p{M}]+)*/gu);
  return matches ?? [];
}

/**
 * Extracts sentences in a Unicode-friendly way.
 */
export function extractSentences(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const lines = trimmed
    .replace(/\r\n/g, "\n")
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const segmenter = getSegmenter("sentence");
  if (segmenter) {
    const sentences: string[] = [];
    for (const line of lines) {
      for (const seg of segmenter.segment(line)) {
        const s = seg.segment.trim();
        if (s && /[\p{L}\p{N}]/u.test(s)) {
          sentences.push(s);
        }
      }
    }
    return sentences;
  }
  return trimmed
    .split(/(?<=[.!?।॥])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && /[\p{L}\p{N}]/u.test(s));
}

export function computeTextStats(
  text: string,
  readingWpm = 200,
  speakingWpm = 130
): TextStats {
  if (!text) {
    return {
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      nonEmptyLines: 0,
      bytes: 0,
      readingTimeSeconds: 0,
      speakingTimeSeconds: 0,
      averageWordLength: 0,
      averageSentenceLength: 0,
      uniqueWords: 0,
      longestWord: "",
    };
  }

  const graphemes = splitGraphemes(text);
  const characters = graphemes.length;
  const charactersNoSpaces = graphemes.filter((g) => !/^\s+$/.test(g)).length;

  const wordsList = extractWords(text);
  const words = wordsList.length;

  const sentencesList = extractSentences(text);
  const sentences = sentencesList.length;

  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const linesArr = normalized.split("\n");
  const lines = linesArr.length;
  const nonEmptyLines = linesArr.filter((l) => l.trim().length > 0).length;

  const paragraphs = normalized
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  const bytes = new TextEncoder().encode(text).length;

  const safeReadingWpm = Math.max(50, readingWpm);
  const safeSpeakingWpm = Math.max(50, speakingWpm);
  const readingTimeSeconds = words > 0 ? Math.ceil((words / safeReadingWpm) * 60) : 0;
  const speakingTimeSeconds = words > 0 ? Math.ceil((words / safeSpeakingWpm) * 60) : 0;

  let totalWordChars = 0;
  let longestWord = "";
  const uniqueSet = new Set<string>();

  for (const w of wordsList) {
    const len = splitGraphemes(w).length;
    totalWordChars += len;
    if (len > splitGraphemes(longestWord).length) {
      longestWord = w;
    }
    uniqueSet.add(w.toLocaleLowerCase());
  }

  const averageWordLength = words > 0 ? Number((totalWordChars / words).toFixed(2)) : 0;
  const averageSentenceLength =
    sentences > 0 ? Number((words / sentences).toFixed(2)) : 0;

  return {
    characters,
    charactersNoSpaces,
    words,
    sentences,
    paragraphs,
    lines,
    nonEmptyLines,
    bytes,
    readingTimeSeconds,
    speakingTimeSeconds,
    averageWordLength,
    averageSentenceLength,
    uniqueWords: uniqueSet.size,
    longestWord,
  };
}

export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) return "0 sec";
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours} hr`);
  if (minutes > 0) parts.push(`${minutes} min`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds} sec`);
  return parts.join(" ");
}

const DEFAULT_STOP_WORDS = new Set([
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "i", "it", "for",
  "not", "on", "with", "he", "as", "you", "do", "at", "this", "but", "his",
  "by", "from", "they", "we", "say", "her", "she", "or", "an", "will", "my",
  "one", "all", "would", "there", "their", "is", "are", "was", "were", "been",
]);

export function computeWordFrequency(
  text: string,
  options: {
    caseSensitive?: boolean;
    ignoreStopWords?: boolean;
    minLength?: number;
    limit?: number;
  } = {}
): FrequencyItem[] {
  const {
    caseSensitive = false,
    ignoreStopWords = false,
    minLength = 1,
    limit = 100,
  } = options;

  const words = extractWords(text);
  if (words.length === 0) return [];

  const counts = new Map<string, number>();
  let totalCounted = 0;

  for (const raw of words) {
    const token = caseSensitive ? raw : raw.toLocaleLowerCase();
    if (splitGraphemes(token).length < minLength) continue;
    if (ignoreStopWords && DEFAULT_STOP_WORDS.has(token.toLocaleLowerCase())) {
      continue;
    }
    counts.set(token, (counts.get(token) ?? 0) + 1);
    totalCounted++;
  }

  if (totalCounted === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([word, count]) => ({
      word,
      count,
      percentage: Number(((count / totalCounted) * 100).toFixed(2)),
    }));
}

export function computeKeywordDensity(
  text: string,
  options: {
    targetKeyword?: string;
    ignoreStopWords?: boolean;
    ngramSize?: number;
  } = {}
): {
  totalWords: number;
  targetMatches: number;
  targetDensity: number;
  items: FrequencyItem[];
} {
  const { targetKeyword = "", ignoreStopWords = true, ngramSize = 1 } = options;
  const words = extractWords(text).map((w) => w.toLocaleLowerCase());
  const totalWords = words.length;
  if (totalWords === 0) {
    return { totalWords: 0, targetMatches: 0, targetDensity: 0, items: [] };
  }

  let targetMatches = 0;
  let targetDensity = 0;
  const cleanTarget = targetKeyword.trim().toLocaleLowerCase();
  if (cleanTarget) {
    const targetTokens = extractWords(cleanTarget).map((w) => w.toLocaleLowerCase());
    if (targetTokens.length === 1) {
      targetMatches = words.filter((w) => w === targetTokens[0]).length;
      targetDensity = Number(((targetMatches / totalWords) * 100).toFixed(2));
    } else if (targetTokens.length > 1) {
      const len = targetTokens.length;
      for (let i = 0; i <= words.length - len; i++) {
        let match = true;
        for (let j = 0; j < len; j++) {
          if (words[i + j] !== targetTokens[j]) {
            match = false;
            break;
          }
        }
        if (match) targetMatches++;
      }
      targetDensity = Number(
        (((targetMatches * len) / totalWords) * 100).toFixed(2)
      );
    }
  }

  const n = Math.max(1, Math.min(3, ngramSize));
  const counts = new Map<string, number>();

  if (n === 1) {
    for (const w of words) {
      if (ignoreStopWords && DEFAULT_STOP_WORDS.has(w)) continue;
      counts.set(w, (counts.get(w) ?? 0) + 1);
    }
  } else {
    for (let i = 0; i <= words.length - n; i++) {
      const slice = words.slice(i, i + n);
      if (ignoreStopWords && slice.every((w) => DEFAULT_STOP_WORDS.has(w))) {
        continue;
      }
      const phrase = slice.join(" ");
      counts.set(phrase, (counts.get(phrase) ?? 0) + 1);
    }
  }

  const items: FrequencyItem[] = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 50)
    .map(([word, count]) => ({
      word,
      count,
      percentage: Number((((count * n) / totalWords) * 100).toFixed(2)),
    }));

  return { totalWords, targetMatches, targetDensity, items };
}
