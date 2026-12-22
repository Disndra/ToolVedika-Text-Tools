import { splitGraphemes } from "./analysis";

const TITLE_MINOR_WORDS = new Set([
  "a", "an", "and", "as", "at", "but", "by", "en", "for", "if", "in",
  "nor", "of", "on", "or", "per", "so", "the", "to", "up", "via", "yet",
]);

export function toUppercase(text: string): string {
  return text.toLocaleUpperCase();
}

export function toLowercase(text: string): string {
  return text.toLocaleLowerCase();
}

export function toTitleCase(text: string, smartMinorWords = true): string {
  if (!text) return "";
  const lines = text.split("\n");
  return lines
    .map((line) => {
      const tokens = line.split(/(\s+)/);
      const wordIndices: number[] = [];
      tokens.forEach((tok, idx) => {
        if (tok.trim().length > 0) wordIndices.push(idx);
      });

      return tokens
        .map((tok, idx) => {
          if (!tok.trim()) return tok;
          const posInLine = wordIndices.indexOf(idx);
          const isEdge = posInLine === 0 || posInLine === wordIndices.length - 1;
          const lower = tok.toLocaleLowerCase();
          if (smartMinorWords && !isEdge && TITLE_MINOR_WORDS.has(lower)) {
            return lower;
          }
          const graphemes = splitGraphemes(lower);
          if (graphemes.length === 0) return tok;
          return graphemes[0].toLocaleUpperCase() + graphemes.slice(1).join("");
        })
        .join("");
    })
    .join("\n");
}

export function toSentenceCase(text: string): string {
  if (!text) return "";
  const lower = text.toLocaleLowerCase();
  let capitalizeNext = true;
  const graphemes = splitGraphemes(lower);
  const result: string[] = [];

  for (const g of graphemes) {
    if (capitalizeNext && /\p{L}/u.test(g)) {
      result.push(g.toLocaleUpperCase());
      capitalizeNext = false;
    } else {
      result.push(g);
      if (/[.!?।\n]/.test(g)) {
        capitalizeNext = true;
      }
    }
  }
  return result.join("");
}

export function toCapitalizeEachWord(text: string): string {
  if (!text) return "";
  return text.replace(/(^|\s)(\S)/gu, (_, space: string, first: string) => {
    return space + first.toLocaleUpperCase();
  });
}

export function toAlternatingCase(text: string, startUpper = false): string {
  if (!text) return "";
  const graphemes = splitGraphemes(text);
  let upper = startUpper;
  return graphemes
    .map((g) => {
      if (!/\p{L}/u.test(g)) return g;
      const out = upper ? g.toLocaleUpperCase() : g.toLocaleLowerCase();
      upper = !upper;
      return out;
    })
    .join("");
}

export function toInverseCase(text: string): string {
  if (!text) return "";
  return splitGraphemes(text)
    .map((g) => {
      const upper = g.toLocaleUpperCase();
      const lower = g.toLocaleLowerCase();
      if (g === upper && g !== lower) return lower;
      if (g === lower && g !== upper) return upper;
      return g;
    })
    .join("");
}

function splitIntoIdentifierWords(text: string): string[] {
  if (!text.trim()) return [];
  const expanded = text
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
  const matches = expanded.match(/[\p{L}\p{N}\p{M}]+/gu);
  return matches ?? [];
}

function convertPerLine(
  text: string,
  converter: (words: string[]) => string
): string {
  if (!text) return "";
  return text
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => {
      if (!line.trim()) return "";
      const words = splitIntoIdentifierWords(line);
      return converter(words);
    })
    .join("\n");
}

export function toCamelCase(text: string, pascalCase = false): string {
  return convertPerLine(text, (words) =>
    words
      .map((word, idx) => {
        const lower = word.toLocaleLowerCase();
        if (idx === 0 && !pascalCase) return lower;
        const graphemes = splitGraphemes(lower);
        if (graphemes.length === 0) return "";
        return graphemes[0].toLocaleUpperCase() + graphemes.slice(1).join("");
      })
      .join("")
  );
}

export function toSnakeCase(text: string, screaming = false): string {
  return convertPerLine(text, (words) => {
    const joined = words.map((w) => w.toLocaleLowerCase()).join("_");
    return screaming ? joined.toLocaleUpperCase() : joined;
  });
}

export function toKebabCase(text: string, screaming = false): string {
  return convertPerLine(text, (words) => {
    const joined = words.map((w) => w.toLocaleLowerCase()).join("-");
    return screaming ? joined.toLocaleUpperCase() : joined;
  });
}
