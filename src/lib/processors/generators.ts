import { marked } from "marked";
import DOMPurify from "dompurify";
import TurndownService from "turndown";

const LOREM_PARAGRAPHS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis.",
  "Praesent blandit laoreet nibh. Fusce convallis metus id felis luctus adipiscing. Pellentesque egestas, neque sit amet convallis pulvinar, justo nulla eleifend augue, ac auctor orci leo non est.",
  "Maecenas malesuada. Praesent congue erat at massa. Sed cursus turpis vitae tortor. Donec posuere vulputate arcu. Phasellus accumsan cursus velit. Vestibulum ante ipsum primis in faucibus orci luctus.",
];

const LOREM_WORDS = Array.from(
  new Set(
    LOREM_PARAGRAPHS.join(" ")
      .toLowerCase()
      .replace(/[.,]/g, "")
      .split(/\s+/)
  )
);

export function generateLoremIpsum(options: {
  unit?: "paragraphs" | "sentences" | "words";
  count?: number;
  startWithLorem?: boolean;
} = {}): string {
  const { unit = "paragraphs", count = 3, startWithLorem = true } = options;
  const safeCount = Math.max(1, Math.min(100, Math.floor(count)));

  if (unit === "words") {
    const words: string[] = [];
    if (startWithLorem) {
      words.push("Lorem", "ipsum", "dolor", "sit", "amet");
    }
    while (words.length < safeCount) {
      const pick = LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
      words.push(pick);
    }
    return words.slice(0, safeCount).join(" ") + ".";
  }

  if (unit === "sentences") {
    const pool = LOREM_PARAGRAPHS.join(" ")
      .split(/(?<=\.)\s+/)
      .filter(Boolean);
    const sentences: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      if (i === 0 && startWithLorem) {
        sentences.push(pool[0]);
      } else {
        sentences.push(pool[Math.floor(Math.random() * pool.length)]);
      }
    }
    return sentences.join(" ");
  }

  const paragraphs: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    if (i === 0 && startWithLorem) {
      paragraphs.push(LOREM_PARAGRAPHS[0]);
    } else {
      paragraphs.push(LOREM_PARAGRAPHS[i % LOREM_PARAGRAPHS.length]);
    }
  }
  return paragraphs.join("\n\n");
}

const WORD_BANK = [
  "aurora", "beacon", "cascade", "delta", "ember", "forest", "glacier",
  "horizon", "island", "journey", "kinetic", "lantern", "meadow", "nebula",
  "ocean", "prism", "quartz", "river", "summit", "timber", "umbra",
  "valley", "willow", "zenith", "atlas", "breeze", "canyon", "drift",
  "echo", "falcon", "garden", "harbor", "ivory", "jasper", "kernel",
  "lagoon", "marble", "nectar", "orbit", "pebble", "ripple", "silver",
  "tundra", "velvet", "wander", "cipher", "spark", "cloud", "bridge",
];

export function generateRandomWords(options: {
  count?: number;
  separator?: string;
  capitalize?: boolean;
} = {}): string {
  const { count = 15, separator = " ", capitalize = false } = options;
  const safeCount = Math.max(1, Math.min(500, Math.floor(count)));
  const words: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    const w = WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)];
    words.push(capitalize ? w.charAt(0).toUpperCase() + w.slice(1) : w);
  }
  return words.join(separator);
}

const SUBJECTS = [
  "The curious developer", "A quiet morning breeze", "Modern web browsers",
  "The mountain trail", "Every creative writer", "A well-structured document",
  "Fast static websites", "The afternoon sunlight", "Clear communication",
  "A thoughtful reader",
];
const VERBS = [
  "transforms", "simplifies", "illuminates", "organizes", "accelerates",
  "connects", "refines", "strengthens", "captures", "delivers",
];
const OBJECTS = [
  "complex ideas into clear prose", "everyday digital workflows",
  "clean and readable text", "ideas across distant teams",
  "important details without clutter", "the quiet rhythm of the page",
  "reliable results in seconds", "fresh perspectives on familiar topics",
];

export function generateRandomSentences(count = 5): string {
  const safeCount = Math.max(1, Math.min(50, Math.floor(count)));
  const out: string[] = [];
  for (let i = 0; i < safeCount; i++) {
    const s = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
    const v = VERBS[Math.floor(Math.random() * VERBS.length)];
    const o = OBJECTS[Math.floor(Math.random() * OBJECTS.length)];
    out.push(`${s} ${v} ${o}.`);
  }
  return out.join(" ");
}

export function generateUrlSlug(
  text: string,
  options: { separator?: "-" | "_"; lowercase?: boolean; maxLength?: number } = {}
): string {
  if (!text.trim()) return "";
  const { separator = "-", lowercase = true, maxLength = 0 } = options;

  let slug = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");

  if (lowercase) {
    slug = slug.toLocaleLowerCase();
  }

  slug = slug
    .replace(/[^\p{L}\p{N}]+/gu, separator)
    .replace(new RegExp(`^\\${separator}+|\\${separator}+$`, "g"), "");

  if (maxLength > 0 && slug.length > maxLength) {
    slug = slug.slice(0, maxLength).replace(new RegExp(`\\${separator}+$`, "g"), "");
  }
  return slug;
}

export function markdownToHtml(markdown: string): {
  rawHtml: string;
  sanitizedHtml: string;
} {
  if (!markdown.trim()) return { rawHtml: "", sanitizedHtml: "" };
  const parsed = marked.parse(markdown, { async: false, gfm: true, breaks: true });
  const html = typeof parsed === "string" ? parsed : "";
  if (typeof window !== "undefined") {
    const clean = DOMPurify.sanitize(html, {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ["script", "style", "iframe", "object", "embed"],
      FORBID_ATTR: ["onerror", "onload", "onclick", "onmouseover"],
    });
    return { rawHtml: clean, sanitizedHtml: clean };
  }
  return { rawHtml: html, sanitizedHtml: html };
}

export function htmlToMarkdown(html: string): string {
  if (!html.trim()) return "";
  const turndown = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });
  turndown.remove(["script", "style"]);
  return turndown.turndown(html);
}

export function textToBinary(
  text: string,
  separator = " "
): string {
  if (!text) return "";
  const bytes = new TextEncoder().encode(text);
  return Array.from(bytes, (b) => b.toString(2).padStart(8, "0")).join(separator);
}

export function binaryToText(binary: string): { output: string; error?: string } {
  const cleaned = binary.trim();
  if (!cleaned) return { output: "" };

  const tokens = cleaned.includes(" ")
    ? cleaned.split(/\s+/)
    : cleaned.match(/.{1,8}/g) ?? [];

  const bytes: number[] = [];
  for (const token of tokens) {
    if (!/^[01]{1,8}$/.test(token)) {
      return {
        output: "",
        error: `Invalid binary byte "${token}". Use 8-bit binary groups (0s and 1s).`,
      };
    }
    bytes.push(parseInt(token, 2));
  }

  try {
    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(
      new Uint8Array(bytes)
    );
    return { output: decoded };
  } catch {
    return {
      output: "",
      error: "Binary sequence does not form valid UTF-8 text.",
    };
  }
}

const MORSE_MAP: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.",
  G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..",
  M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
  S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
  "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.",
  "!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-",
  "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-",
  "+": ".-.-.", "-": "-....-", "_": "..--.-", '"': ".-..-.",
  "$": "...-..-", "@": ".--.-.",
};

const REVERSE_MORSE_MAP: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([char, code]) => [code, char])
);

export function textToMorse(text: string): string {
  if (!text.trim()) return "";
  return text
    .trim()
    .toUpperCase()
    .split(/\s+/)
    .map((word) =>
      Array.from(word)
        .map((ch) => MORSE_MAP[ch] ?? "")
        .filter(Boolean)
        .join(" ")
    )
    .filter(Boolean)
    .join(" / ");
}

export function morseToText(morse: string): { output: string; error?: string } {
  const cleaned = morse.trim();
  if (!cleaned) return { output: "" };

  const words = cleaned.split(/\s*\/\s*|\s{3,}/);
  const decodedWords: string[] = [];

  for (const word of words) {
    const letters = word.trim().split(/\s+/).filter(Boolean);
    let wordOut = "";
    for (const code of letters) {
      const ch = REVERSE_MORSE_MAP[code];
      if (!ch) {
        return {
          output: "",
          error: `Unrecognized Morse sequence "${code}". Use dots (.), dashes (-), spaces between letters, and / between words.`,
        };
      }
      wordOut += ch;
    }
    if (wordOut) decodedWords.push(wordOut);
  }

  return { output: decodedWords.join(" ") };
}
