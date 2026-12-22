import { diffChars, diffLines, diffWords } from "diff";
import { splitGraphemes } from "./analysis";
import type { DiffSegment } from "./types";

export function findAndReplace(
  text: string,
  options: {
    find: string;
    replace: string;
    caseSensitive?: boolean;
    useRegex?: boolean;
    wholeWord?: boolean;
  }
): { output: string; matchCount: number; error?: string } {
  if (!text || !options.find) {
    return { output: text, matchCount: 0 };
  }

  const {
    find,
    replace,
    caseSensitive = false,
    useRegex = false,
    wholeWord = false,
  } = options;

  try {
    const flags = caseSensitive ? "gu" : "giu";
    const escaped = find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let patternSource = useRegex ? find : escaped;

    if (wholeWord && !useRegex) {
      patternSource = `(?<![\\p{L}\\p{N}_])${patternSource}(?![\\p{L}\\p{N}_])`;
    }

    const regex = new RegExp(patternSource, flags);
    let matchCount = 0;
    const output = text.replace(regex, (match, ...args) => {
      matchCount++;
      if (useRegex) {
        // Support $1, $2, $& in regex replacement natively via single replace
        return match;
      }
      void args;
      return replace;
    });

    if (useRegex && matchCount > 0) {
      const finalOutput = text.replace(regex, replace);
      return { output: finalOutput, matchCount };
    }

    return { output, matchCount };
  } catch (err) {
    return {
      output: text,
      matchCount: 0,
      error: err instanceof Error ? err.message : "Invalid regular expression",
    };
  }
}

export function reverseText(text: string, perLine = false): string {
  if (!text) return "";
  if (perLine) {
    return text
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((line) => splitGraphemes(line).reverse().join(""))
      .join("\n");
  }
  return splitGraphemes(text).reverse().join("");
}

export function reverseWords(text: string, perLine = true): string {
  if (!text) return "";
  if (perLine) {
    return text
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return "";
        return trimmed.split(/\s+/).reverse().join(" ");
      })
      .join("\n");
  }
  return text.trim().split(/\s+/).reverse().join(" ");
}

export function reverseLines(text: string): string {
  if (!text) return "";
  return text.replace(/\r\n/g, "\n").split("\n").reverse().join("\n");
}

export function sortLinesAlphabetically(
  text: string,
  options: {
    order?: "asc" | "desc";
    caseSensitive?: boolean;
    natural?: boolean;
    removeDuplicates?: boolean;
  } = {}
): string {
  if (!text) return "";
  const {
    order = "asc",
    caseSensitive = false,
    natural = true,
    removeDuplicates = false,
  } = options;

  let lines = text.replace(/\r\n/g, "\n").split("\n");
  if (removeDuplicates) {
    const seen = new Set<string>();
    lines = lines.filter((line) => {
      const key = caseSensitive ? line : line.toLocaleLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  const collator = new Intl.Collator(undefined, {
    sensitivity: caseSensitive ? "variant" : "base",
    numeric: natural,
  });

  lines.sort((a, b) => {
    const cmp = collator.compare(a, b);
    return order === "desc" ? -cmp : cmp;
  });

  return lines.join("\n");
}

export function shuffleLines(text: string, ignoreEmpty = false): string {
  if (!text) return "";
  let lines = text.replace(/\r\n/g, "\n").split("\n");
  if (ignoreEmpty) {
    lines = lines.filter((l) => l.trim().length > 0);
  }
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lines[i], lines[j]] = [lines[j], lines[i]];
  }
  return lines.join("\n");
}

export function repeatText(
  text: string,
  options: { count?: number; separator?: string } = {}
): { output: string; error?: string } {
  if (!text) return { output: "" };
  const count = Math.floor(options.count ?? 3);
  if (count < 1 || count > 10000) {
    return {
      output: "",
      error: "Repeat count must be between 1 and 10,000.",
    };
  }
  const separator = options.separator ?? "\n";
  return { output: Array.from({ length: count }, () => text).join(separator) };
}

export function splitText(
  text: string,
  options: { delimiter?: string; mode?: "delimiter" | "length"; chunkLength?: number } = {}
): string {
  if (!text) return "";
  const { delimiter = ",", mode = "delimiter", chunkLength = 10 } = options;

  if (mode === "length") {
    const size = Math.max(1, Math.floor(chunkLength));
    const graphemes = splitGraphemes(text);
    const chunks: string[] = [];
    for (let i = 0; i < graphemes.length; i += size) {
      chunks.push(graphemes.slice(i, i + size).join(""));
    }
    return chunks.join("\n");
  }

  if (!delimiter) {
    return splitGraphemes(text).join("\n");
  }

  return text
    .split(delimiter)
    .map((part) => part.trim())
    .join("\n");
}

export function joinText(
  text: string,
  options: { delimiter?: string; skipEmpty?: boolean } = {}
): string {
  if (!text) return "";
  const { delimiter = ", ", skipEmpty = true } = options;
  let lines = text.replace(/\r\n/g, "\n").split("\n").map((l) => l.trim());
  if (skipEmpty) {
    lines = lines.filter((l) => l.length > 0);
  }
  return lines.join(delimiter);
}

export function compareTexts(
  original: string,
  modified: string,
  mode: "lines" | "words" | "chars" = "lines"
): {
  segments: DiffSegment[];
  addedCount: number;
  removedCount: number;
  unchangedCount: number;
} {
  const changes =
    mode === "chars"
      ? diffChars(original, modified)
      : mode === "words"
        ? diffWords(original, modified)
        : diffLines(original, modified);

  let addedCount = 0;
  let removedCount = 0;
  let unchangedCount = 0;

  const segments: DiffSegment[] = changes.map((part) => {
    if (part.added) addedCount++;
    else if (part.removed) removedCount++;
    else unchangedCount++;
    return {
      value: part.value,
      added: part.added,
      removed: part.removed,
    };
  });

  return { segments, addedCount, removedCount, unchangedCount };
}
