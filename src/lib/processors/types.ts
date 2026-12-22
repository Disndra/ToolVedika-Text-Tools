export interface TextStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  nonEmptyLines: number;
  bytes: number;
  readingTimeSeconds: number;
  speakingTimeSeconds: number;
  averageWordLength: number;
  averageSentenceLength: number;
  uniqueWords: number;
  longestWord: string;
}

export interface FrequencyItem {
  word: string;
  count: number;
  percentage: number;
}

export interface DiffSegment {
  value: string;
  added?: boolean;
  removed?: boolean;
}

export type ToolOptionValue = string | number | boolean;
export type ToolOptionsState = Record<string, ToolOptionValue>;
