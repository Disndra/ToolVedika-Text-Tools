export function removeDuplicateLines(
  text: string,
  options: { caseSensitive?: boolean; trimLines?: boolean; keepEmpty?: boolean } = {}
): { output: string; removedCount: number } {
  if (!text) return { output: "", removedCount: 0 };
  const { caseSensitive = true, trimLines = false, keepEmpty = true } = options;
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const seen = new Set<string>();
  const kept: string[] = [];
  let removedCount = 0;

  for (const raw of lines) {
    const line = trimLines ? raw.trim() : raw;
    if (!keepEmpty && line.length === 0) {
      removedCount++;
      continue;
    }
    const key = caseSensitive ? line : line.toLocaleLowerCase();
    if (seen.has(key)) {
      removedCount++;
    } else {
      seen.add(key);
      kept.push(line);
    }
  }
  return { output: kept.join("\n"), removedCount };
}

export function removeExtraSpaces(
  text: string,
  options: { trimLines?: boolean; collapseNewlines?: boolean } = {}
): string {
  if (!text) return "";
  const { trimLines = true, collapseNewlines = false } = options;
  let result = text.replace(/\r\n/g, "\n");
  result = result
    .split("\n")
    .map((line) => {
      const collapsed = line.replace(/[ \t\u00A0]+/g, " ");
      return trimLines ? collapsed.trim() : collapsed;
    })
    .join("\n");

  if (collapseNewlines) {
    result = result.replace(/\n{3,}/g, "\n\n").trim();
  }
  return result;
}

export function removeEmptyLines(
  text: string,
  whitespaceOnlyIsEmpty = true
): { output: string; removedCount: number } {
  if (!text) return { output: "", removedCount: 0 };
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const kept: string[] = [];
  let removedCount = 0;

  for (const line of lines) {
    const isEmpty = whitespaceOnlyIsEmpty ? line.trim().length === 0 : line.length === 0;
    if (isEmpty) {
      removedCount++;
    } else {
      kept.push(line);
    }
  }
  return { output: kept.join("\n"), removedCount };
}

export function removeLineBreaks(
  text: string,
  options: { replacement?: string; preserveParagraphs?: boolean } = {}
): string {
  if (!text) return "";
  const { replacement = " ", preserveParagraphs = false } = options;
  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  if (preserveParagraphs) {
    return normalized
      .split(/\n\s*\n/)
      .map((para) =>
        para
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean)
          .join(replacement)
      )
      .filter(Boolean)
      .join("\n\n");
  }

  return normalized
    .split("\n")
    .map((l) => l.trim())
    .filter((l, idx, arr) => l.length > 0 || (idx > 0 && idx < arr.length - 1 && replacement === ""))
    .join(replacement);
}

export function removeSpecialCharacters(
  text: string,
  options: {
    keepSpaces?: boolean;
    keepNewlines?: boolean;
    keepNumbers?: boolean;
    allowedExtra?: string;
  } = {}
): string {
  if (!text) return "";
  const {
    keepSpaces = true,
    keepNewlines = true,
    keepNumbers = true,
    allowedExtra = "",
  } = options;

  const extraSet = new Set(Array.from(allowedExtra));
  const chars = Array.from(text);

  return chars
    .filter((ch) => {
      if (/\p{L}|\p{M}/u.test(ch)) return true;
      if (keepNumbers && /\p{N}/u.test(ch)) return true;
      if (keepNewlines && (ch === "\n" || ch === "\r")) return true;
      if (keepSpaces && (ch === " " || ch === "\t")) return true;
      if (extraSet.has(ch)) return true;
      return false;
    })
    .join("");
}

export function removeNumbers(
  text: string,
  collapseExtraSpaces = true
): string {
  if (!text) return "";
  const stripped = text.replace(/\p{N}+/gu, "");
  if (!collapseExtraSpaces) return stripped;
  return stripped
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").trim())
    .join("\n");
}

export function removeHtmlTags(
  text: string,
  options: { decodeEntities?: boolean; preserveLineBreaks?: boolean } = {}
): string {
  if (!text) return "";
  const { decodeEntities = true, preserveLineBreaks = true } = options;

  let working = text;
  if (preserveLineBreaks) {
    working = working
      .replace(/<\s*br\s*\/?>/gi, "\n")
      .replace(/<\/\s*(p|div|li|h[1-6]|tr|blockquote)\s*>/gi, "\n");
  }

  let stripped = working.replace(/<[^>]*>/g, "");

  if (decodeEntities && typeof window !== "undefined") {
    const doc = new DOMParser().parseFromString(stripped, "text/html");
    stripped = doc.documentElement.textContent ?? stripped;
  } else if (decodeEntities) {
    stripped = stripped
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, " ");
  }

  return stripped.replace(/\n{3,}/g, "\n\n").trim();
}

export function trimText(
  text: string,
  mode: "both" | "lines" | "edges" = "both"
): string {
  if (!text) return "";
  const normalized = text.replace(/\r\n/g, "\n");
  if (mode === "edges") {
    return normalized.trim();
  }
  const lineTrimmed = normalized
    .split("\n")
    .map((l) => l.trim())
    .join("\n");
  return mode === "both" ? lineTrimmed.trim() : lineTrimmed;
}

export function addLineNumbers(
  text: string,
  options: {
    startAt?: number;
    separator?: string;
    padZero?: boolean;
    skipEmpty?: boolean;
  } = {}
): string {
  if (!text) return "";
  const {
    startAt = 1,
    separator = ". ",
    padZero = false,
    skipEmpty = false,
  } = options;

  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const maxNum = startAt + lines.length - 1;
  const width = padZero ? String(Math.max(1, maxNum)).length : 0;

  let current = startAt;
  return lines
    .map((line) => {
      if (skipEmpty && line.trim().length === 0) {
        return line;
      }
      const numStr =
        width > 0 ? String(current).padStart(width, "0") : String(current);
      current++;
      return `${numStr}${separator}${line}`;
    })
    .join("\n");
}

export function addPrefixAndSuffix(
  text: string,
  options: { prefix?: string; suffix?: string; skipEmpty?: boolean } = {}
): string {
  if (!text) return "";
  const { prefix = "", suffix = "", skipEmpty = false } = options;
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => {
      if (skipEmpty && line.trim().length === 0) return line;
      return `${prefix}${line}${suffix}`;
    })
    .join("\n");
}
