"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertCircle, ArrowRightLeft, RefreshCw } from "lucide-react";
import type { ToolDefinition } from "@/config/tools";
import { recordRecentTool } from "@/lib/recentTools";
import { trackToolUsage } from "@/lib/analytics";
import {
  computeKeywordDensity,
  computeTextStats,
  computeWordFrequency,
  formatDuration,
} from "@/lib/processors/analysis";
import {
  toAlternatingCase,
  toCamelCase,
  toCapitalizeEachWord,
  toInverseCase,
  toKebabCase,
  toLowercase,
  toSentenceCase,
  toSnakeCase,
  toTitleCase,
  toUppercase,
} from "@/lib/processors/caseConversion";
import {
  addLineNumbers,
  addPrefixAndSuffix,
  removeDuplicateLines,
  removeEmptyLines,
  removeExtraSpaces,
  removeHtmlTags,
  removeLineBreaks,
  removeNumbers,
  removeSpecialCharacters,
  trimText,
} from "@/lib/processors/cleaning";
import {
  compareTexts,
  findAndReplace,
  joinText,
  repeatText,
  reverseLines,
  reverseText,
  reverseWords,
  shuffleLines,
  sortLinesAlphabetically,
  splitText,
} from "@/lib/processors/manipulation";
import {
  binaryToText,
  generateLoremIpsum,
  generateRandomSentences,
  generateRandomWords,
  generateUrlSlug,
  htmlToMarkdown,
  markdownToHtml,
  morseToText,
  textToBinary,
  textToMorse,
} from "@/lib/processors/generators";
import {
  CopyButton,
  DownloadButton,
  PasteButton,
  ResetButton,
  SampleButton,
  UploadButton,
} from "@/components/tools/ActionButtons";
import {
  AnalysisDashboard,
  StatisticsBar,
} from "@/components/tools/StatisticsPanel";

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    if (delayMs <= 0) {
      setDebounced(value);
      return;
    }
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

export function ToolWorkspace({ tool }: { tool: ToolDefinition }) {
  const [input, setInput] = useState("");
  const [compareInput, setCompareInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [genSeed, setGenSeed] = useState(0);
  const [markdownTab, setMarkdownTab] = useState<"preview" | "html">("preview");

  // Tool-specific options state
  const [readingWpm, setReadingWpm] = useState(200);
  const [speakingWpm, setSpeakingWpm] = useState(130);
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [ignoreStopWords, setIgnoreStopWords] = useState(true);
  const [minWordLength, setMinWordLength] = useState(1);
  const [targetKeyword, setTargetKeyword] = useState("");
  const [ngramSize, setNgramSize] = useState(1);
  const [smartMinorWords, setSmartMinorWords] = useState(true);
  const [startUpper, setStartUpper] = useState(false);
  const [pascalCase, setPascalCase] = useState(false);
  const [screamingCase, setScreamingCase] = useState(false);
  const [trimLinesOpt, setTrimLinesOpt] = useState(true);
  const [keepEmpty, setKeepEmpty] = useState(true);
  const [collapseNewlines, setCollapseNewlines] = useState(false);
  const [preserveParagraphs, setPreserveParagraphs] = useState(true);
  const [lineBreakReplacement, setLineBreakReplacement] = useState(" ");
  const [keepNumbers, setKeepNumbers] = useState(true);
  const [keepSpaces, setKeepSpaces] = useState(true);
  const [keepNewlines, setKeepNewlines] = useState(true);
  const [allowedExtra, setAllowedExtra] = useState("");
  const [decodeEntities, setDecodeEntities] = useState(true);
  const [trimMode, setTrimMode] = useState<"both" | "lines" | "edges">("both");
  const [lineStartAt, setLineStartAt] = useState(1);
  const [lineSeparator, setLineSeparator] = useState(". ");
  const [padZero, setPadZero] = useState(false);
  const [skipEmpty, setSkipEmpty] = useState(false);
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [findQuery, setFindQuery] = useState("");
  const [replaceValue, setReplaceValue] = useState("");
  const [useRegex, setUseRegex] = useState(false);
  const [wholeWord, setWholeWord] = useState(false);
  const [perLine, setPerLine] = useState(true);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [naturalSort, setNaturalSort] = useState(true);
  const [dedupeOnSort, setDedupeOnSort] = useState(false);
  const [repeatCount, setRepeatCount] = useState(3);
  const [repeatSeparator, setRepeatSeparator] = useState("\n");
  const [splitMode, setSplitMode] = useState<"delimiter" | "length">("delimiter");
  const [splitDelimiter, setSplitDelimiter] = useState(",");
  const [chunkLength, setChunkLength] = useState(10);
  const [joinDelimiter, setJoinDelimiter] = useState(", ");
  const [diffMode, setDiffMode] = useState<"lines" | "words" | "chars">("lines");
  const [loremUnit, setLoremUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [loremCount, setLoremCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [randomWordCount, setRandomWordCount] = useState(15);
  const [randomWordSep, setRandomWordSep] = useState(" ");
  const [randomWordCap, setRandomWordCap] = useState(false);
  const [randomSentenceCount, setRandomSentenceCount] = useState(5);
  const [slugSeparator, setSlugSeparator] = useState<"-" | "_">("-");
  const [slugMaxLen, setSlugMaxLen] = useState(0);
  const [binarySpaceSep, setBinarySpaceSep] = useState(true);

  useEffect(() => {
    recordRecentTool(tool.slug);
    trackToolUsage(tool.slug, "open");
  }, [tool.slug]);

  // Debounce large inputs (> 15k chars) so typing stays smooth
  const debounceMs = input.length > 15000 ? 180 : 0;
  const debouncedInput = useDebouncedValue(input, debounceMs);
  const debouncedCompare = useDebouncedValue(
    compareInput,
    compareInput.length > 15000 ? 180 : 0
  );

  // Compute analysis stats
  const inputStats = useMemo(
    () => computeTextStats(debouncedInput, readingWpm, speakingWpm),
    [debouncedInput, readingWpm, speakingWpm]
  );

  // Compute frequency / keyword density
  const frequencyData = useMemo(() => {
    if (tool.id === "word-frequency-counter") {
      return {
        items: computeWordFrequency(debouncedInput, {
          caseSensitive,
          ignoreStopWords,
          minLength: minWordLength,
        }),
        totalWords: inputStats.words,
        targetMatches: 0,
        targetDensity: 0,
      };
    }
    if (tool.id === "keyword-density-checker") {
      return computeKeywordDensity(debouncedInput, {
        targetKeyword,
        ignoreStopWords,
        ngramSize,
      });
    }
    return null;
  }, [
    tool.id,
    debouncedInput,
    caseSensitive,
    ignoreStopWords,
    minWordLength,
    targetKeyword,
    ngramSize,
    inputStats.words,
  ]);

  // Compute diff result
  const diffResult = useMemo(() => {
    if (tool.id !== "text-compare") return null;
    return compareTexts(debouncedInput, debouncedCompare, diffMode);
  }, [tool.id, debouncedInput, debouncedCompare, diffMode]);

  // Compute transform / generator / markdown output
  const computed = useMemo<{
    output: string;
    sanitizedHtml?: string;
    infoNote?: string;
    error?: string;
  }>(() => {
    void shuffleSeed;
    void genSeed;

    switch (tool.id) {
      // Case Conversion
      case "uppercase-converter":
        return { output: toUppercase(debouncedInput) };
      case "lowercase-converter":
        return { output: toLowercase(debouncedInput) };
      case "title-case-converter":
        return { output: toTitleCase(debouncedInput, smartMinorWords) };
      case "sentence-case-converter":
        return { output: toSentenceCase(debouncedInput) };
      case "capitalize-each-word":
        return { output: toCapitalizeEachWord(debouncedInput) };
      case "alternating-case-converter":
        return { output: toAlternatingCase(debouncedInput, startUpper) };
      case "inverse-case-converter":
        return { output: toInverseCase(debouncedInput) };
      case "camel-case-converter":
        return { output: toCamelCase(debouncedInput, pascalCase) };
      case "snake-case-converter":
        return { output: toSnakeCase(debouncedInput, screamingCase) };
      case "kebab-case-converter":
        return { output: toKebabCase(debouncedInput, screamingCase) };

      // Cleaning
      case "remove-duplicate-lines": {
        const res = removeDuplicateLines(debouncedInput, {
          caseSensitive,
          trimLines: trimLinesOpt,
          keepEmpty,
        });
        return {
          output: res.output,
          infoNote: debouncedInput
            ? `Removed ${res.removedCount} duplicate line${res.removedCount === 1 ? "" : "s"}.`
            : undefined,
        };
      }
      case "remove-extra-spaces":
        return {
          output: removeExtraSpaces(debouncedInput, {
            trimLines: trimLinesOpt,
            collapseNewlines,
          }),
        };
      case "remove-empty-lines": {
        const res = removeEmptyLines(debouncedInput, true);
        return {
          output: res.output,
          infoNote: debouncedInput
            ? `Removed ${res.removedCount} empty line${res.removedCount === 1 ? "" : "s"}.`
            : undefined,
        };
      }
      case "remove-line-breaks":
        return {
          output: removeLineBreaks(debouncedInput, {
            replacement: lineBreakReplacement,
            preserveParagraphs,
          }),
        };
      case "remove-special-characters":
        return {
          output: removeSpecialCharacters(debouncedInput, {
            keepNumbers,
            keepSpaces,
            keepNewlines,
            allowedExtra,
          }),
        };
      case "remove-numbers-from-text":
        return { output: removeNumbers(debouncedInput, true) };
      case "remove-html-tags":
        return {
          output: removeHtmlTags(debouncedInput, {
            decodeEntities,
            preserveLineBreaks: true,
          }),
        };
      case "text-trimmer":
        return { output: trimText(debouncedInput, trimMode) };
      case "add-line-numbers":
        return {
          output: addLineNumbers(debouncedInput, {
            startAt: lineStartAt,
            separator: lineSeparator,
            padZero,
            skipEmpty,
          }),
        };
      case "add-prefix-and-suffix":
        return {
          output: addPrefixAndSuffix(debouncedInput, {
            prefix,
            suffix,
            skipEmpty,
          }),
        };

      // Manipulation
      case "find-and-replace": {
        const res = findAndReplace(debouncedInput, {
          find: findQuery,
          replace: replaceValue,
          caseSensitive,
          useRegex,
          wholeWord,
        });
        return {
          output: res.output,
          error: res.error,
          infoNote:
            findQuery && !res.error
              ? `${res.matchCount} match${res.matchCount === 1 ? "" : "es"} replaced.`
              : undefined,
        };
      }
      case "reverse-text":
        return { output: reverseText(debouncedInput, perLine) };
      case "reverse-words":
        return { output: reverseWords(debouncedInput, perLine) };
      case "reverse-lines":
        return { output: reverseLines(debouncedInput) };
      case "alphabetical-text-sorter":
        return {
          output: sortLinesAlphabetically(debouncedInput, {
            order: sortOrder,
            caseSensitive,
            natural: naturalSort,
            removeDuplicates: dedupeOnSort,
          }),
        };
      case "random-line-shuffler":
        return { output: shuffleLines(debouncedInput, skipEmpty) };
      case "text-repeater": {
        const res = repeatText(debouncedInput, {
          count: repeatCount,
          separator: repeatSeparator,
        });
        return { output: res.output, error: res.error };
      }
      case "text-splitter":
        return {
          output: splitText(debouncedInput, {
            mode: splitMode,
            delimiter: splitDelimiter,
            chunkLength,
          }),
        };
      case "text-joiner":
        return {
          output: joinText(debouncedInput, {
            delimiter: joinDelimiter,
            skipEmpty,
          }),
        };

      // Generators & Converters
      case "lorem-ipsum-generator":
        return {
          output: generateLoremIpsum({
            unit: loremUnit,
            count: loremCount,
            startWithLorem,
          }),
        };
      case "random-word-generator":
        return {
          output: generateRandomWords({
            count: randomWordCount,
            separator: randomWordSep,
            capitalize: randomWordCap,
          }),
        };
      case "random-sentence-generator":
        return { output: generateRandomSentences(randomSentenceCount) };
      case "url-slug-generator":
        return {
          output: generateUrlSlug(debouncedInput, {
            separator: slugSeparator,
            lowercase: true,
            maxLength: slugMaxLen,
          }),
        };
      case "markdown-to-html": {
        const res = markdownToHtml(debouncedInput);
        return { output: res.rawHtml, sanitizedHtml: res.sanitizedHtml };
      }
      case "html-to-markdown":
        return { output: htmlToMarkdown(debouncedInput) };
      case "text-to-binary":
        return {
          output: textToBinary(debouncedInput, binarySpaceSep ? " " : ""),
        };
      case "binary-to-text": {
        const res = binaryToText(debouncedInput);
        return { output: res.output, error: res.error };
      }
      case "text-to-morse-code":
        return { output: textToMorse(debouncedInput) };
      case "morse-code-to-text": {
        const res = morseToText(debouncedInput);
        return { output: res.output, error: res.error };
      }

      default:
        return { output: debouncedInput };
    }
  }, [
    tool.id,
    debouncedInput,
    shuffleSeed,
    genSeed,
    smartMinorWords,
    startUpper,
    pascalCase,
    screamingCase,
    caseSensitive,
    trimLinesOpt,
    keepEmpty,
    collapseNewlines,
    lineBreakReplacement,
    preserveParagraphs,
    keepNumbers,
    keepSpaces,
    keepNewlines,
    allowedExtra,
    decodeEntities,
    trimMode,
    lineStartAt,
    lineSeparator,
    padZero,
    skipEmpty,
    prefix,
    suffix,
    findQuery,
    replaceValue,
    useRegex,
    wholeWord,
    perLine,
    sortOrder,
    naturalSort,
    dedupeOnSort,
    repeatCount,
    repeatSeparator,
    splitMode,
    splitDelimiter,
    chunkLength,
    joinDelimiter,
    loremUnit,
    loremCount,
    startWithLorem,
    randomWordCount,
    randomWordSep,
    randomWordCap,
    randomSentenceCount,
    slugSeparator,
    slugMaxLen,
    binarySpaceSep,
  ]);

  const activeError = errorMsg || computed.error;

  const handleLoadSample = () => {
    setErrorMsg(null);
    if (tool.id === "text-compare") {
      setInput(tool.sampleText);
      setCompareInput(
        "ToolVedika makes text editing simple and fast.\nIt supports 50 free online tools.\nAll processing happens privately in your browser."
      );
    } else {
      setInput(tool.sampleText);
    }
    trackToolUsage(tool.slug, "load_sample");
  };

  const handleReset = () => {
    setInput("");
    setCompareInput("");
    setErrorMsg(null);
    trackToolUsage(tool.slug, "reset");
  };

  const handleSwap = () => {
    if (tool.id === "text-compare") {
      const prev = input;
      setInput(compareInput);
      setCompareInput(prev);
    } else if (computed.output) {
      setInput(computed.output);
    }
  };

  const analysisReportText = useMemo(() => {
    if (tool.uiMode !== "analysis") return "";
    return [
      `ToolVedika ${tool.name} Report`,
      `Words: ${inputStats.words}`,
      `Characters (with spaces): ${inputStats.characters}`,
      `Characters (no spaces): ${inputStats.charactersNoSpaces}`,
      `Sentences: ${inputStats.sentences}`,
      `Paragraphs: ${inputStats.paragraphs}`,
      `Lines: ${inputStats.lines} (Non-empty: ${inputStats.nonEmptyLines})`,
      `Unique Words: ${inputStats.uniqueWords}`,
      `Reading Time: ${formatDuration(inputStats.readingTimeSeconds)}`,
      `Speaking Time: ${formatDuration(inputStats.speakingTimeSeconds)}`,
    ].join("\n");
  }, [tool.uiMode, tool.name, inputStats]);

  const frequencyCsvText = useMemo(() => {
    if (!frequencyData || frequencyData.items.length === 0) return "";
    const header = "Term,Count,Percentage";
    const rows = frequencyData.items.map(
      (i) => `"${i.word.replace(/"/g, '""')}",${i.count},${i.percentage}%`
    );
    return [header, ...rows].join("\n");
  }, [frequencyData]);

  // Render tool-specific configuration bar
  const renderControls = () => {
    switch (tool.id) {
      case "reading-time-calculator":
        return (
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Reading Speed (WPM):
              <input
                type="number"
                min={50}
                max={1000}
                value={readingWpm}
                onChange={(e) => setReadingWpm(Number(e.target.value) || 200)}
                className="ml-2 w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
          </div>
        );
      case "speaking-time-calculator":
        return (
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Speaking Speed (WPM):
              <input
                type="number"
                min={50}
                max={500}
                value={speakingWpm}
                onChange={(e) => setSpeakingWpm(Number(e.target.value) || 130)}
                className="ml-2 w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
          </div>
        );
      case "word-frequency-counter":
        return (
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={ignoreStopWords}
                onChange={(e) => setIgnoreStopWords(e.target.checked)}
                className="rounded border-slate-300 text-blue-600"
              />
              Ignore common stop words
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
                className="rounded border-slate-300 text-blue-600"
              />
              Case sensitive
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Min length:
              <input
                type="number"
                min={1}
                max={20}
                value={minWordLength}
                onChange={(e) => setMinWordLength(Math.max(1, Number(e.target.value) || 1))}
                className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
          </div>
        );
      case "keyword-density-checker":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Target keyword:
              <input
                type="text"
                value={targetKeyword}
                onChange={(e) => setTargetKeyword(e.target.value)}
                placeholder="e.g. online text tools"
                className="w-44 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Phrase size:
              <select
                value={ngramSize}
                onChange={(e) => setNgramSize(Number(e.target.value))}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={1}>1-Word</option>
                <option value={2}>2-Word Phrases</option>
                <option value={3}>3-Word Phrases</option>
              </select>
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={ignoreStopWords}
                onChange={(e) => setIgnoreStopWords(e.target.checked)}
                className="rounded border-slate-300 text-blue-600"
              />
              Filter stop words
            </label>
          </div>
        );
      case "title-case-converter":
        return (
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={smartMinorWords}
              onChange={(e) => setSmartMinorWords(e.target.checked)}
            />
            Keep minor words lowercase (a, an, the, and, of, in)
          </label>
        );
      case "alternating-case-converter":
        return (
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={startUpper}
              onChange={(e) => setStartUpper(e.target.checked)}
            />
            Start with UPPERCASE letter
          </label>
        );
      case "camel-case-converter":
        return (
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={pascalCase}
              onChange={(e) => setPascalCase(e.target.checked)}
            />
            PascalCase (capitalize first word too)
          </label>
        );
      case "snake-case-converter":
      case "kebab-case-converter":
        return (
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={screamingCase}
              onChange={(e) => setScreamingCase(e.target.checked)}
            />
            UPPERCASE (SCREAMING)
          </label>
        );
      case "remove-duplicate-lines":
        return (
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
              />
              Case sensitive
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={trimLinesOpt}
                onChange={(e) => setTrimLinesOpt(e.target.checked)}
              />
              Trim lines
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={keepEmpty}
                onChange={(e) => setKeepEmpty(e.target.checked)}
              />
              Keep first blank line
            </label>
          </div>
        );
      case "remove-extra-spaces":
        return (
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={trimLinesOpt}
                onChange={(e) => setTrimLinesOpt(e.target.checked)}
              />
              Trim line edges
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={collapseNewlines}
                onChange={(e) => setCollapseNewlines(e.target.checked)}
              />
              Collapse multiple blank lines
            </label>
          </div>
        );
      case "remove-line-breaks":
        return (
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={preserveParagraphs}
                onChange={(e) => setPreserveParagraphs(e.target.checked)}
              />
              Preserve paragraphs
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Replace break with:
              <select
                value={lineBreakReplacement}
                onChange={(e) => setLineBreakReplacement(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value=" ">Single Space</option>
                <option value="">Nothing (Join directly)</option>
              </select>
            </label>
          </div>
        );
      case "remove-special-characters":
        return (
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={keepNumbers}
                onChange={(e) => setKeepNumbers(e.target.checked)}
              />
              Keep numbers
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={keepSpaces}
                onChange={(e) => setKeepSpaces(e.target.checked)}
              />
              Keep spaces
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={keepNewlines}
                onChange={(e) => setKeepNewlines(e.target.checked)}
              />
              Keep line breaks
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Allow extra chars:
              <input
                type="text"
                value={allowedExtra}
                onChange={(e) => setAllowedExtra(e.target.value)}
                placeholder="e.g. -_"
                className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
          </div>
        );
      case "remove-html-tags":
        return (
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={decodeEntities}
              onChange={(e) => setDecodeEntities(e.target.checked)}
            />
            Decode HTML entities (&amp;amp;, &amp;nbsp;, etc.)
          </label>
        );
      case "text-trimmer":
        return (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Trim mode:
            </span>
            <select
              value={trimMode}
              onChange={(e) => setTrimMode(e.target.value as "both" | "lines" | "edges")}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="both">Each line + outer edges</option>
              <option value="lines">Each line only</option>
              <option value="edges">Outer edges only</option>
            </select>
          </div>
        );
      case "add-line-numbers":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Start at:
              <input
                type="number"
                value={lineStartAt}
                onChange={(e) => setLineStartAt(Number(e.target.value) || 0)}
                className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Separator:
              <input
                type="text"
                value={lineSeparator}
                onChange={(e) => setLineSeparator(e.target.value)}
                className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={padZero}
                onChange={(e) => setPadZero(e.target.checked)}
              />
              Zero-pad (01, 02)
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={skipEmpty}
                onChange={(e) => setSkipEmpty(e.target.checked)}
              />
              Skip empty lines
            </label>
          </div>
        );
      case "add-prefix-and-suffix":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Prefix:
              <input
                type="text"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value)}
                placeholder="e.g. '- ' or <li>"
                className="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Suffix:
              <input
                type="text"
                value={suffix}
                onChange={(e) => setSuffix(e.target.value)}
                placeholder="e.g. ',' or </li>"
                className="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={skipEmpty}
                onChange={(e) => setSkipEmpty(e.target.checked)}
              />
              Skip empty lines
            </label>
          </div>
        );
      case "find-and-replace":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <input
              type="text"
              value={findQuery}
              onChange={(e) => setFindQuery(e.target.value)}
              placeholder="Find text or regex..."
              aria-label="Find text"
              className="w-44 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <input
              type="text"
              value={replaceValue}
              onChange={(e) => setReplaceValue(e.target.value)}
              placeholder="Replace with..."
              aria-label="Replace with"
              className="w-44 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
              />
              Case sensitive
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={wholeWord}
                onChange={(e) => setWholeWord(e.target.checked)}
              />
              Whole word
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={useRegex}
                onChange={(e) => setUseRegex(e.target.checked)}
              />
              Regex
            </label>
          </div>
        );
      case "reverse-text":
      case "reverse-words":
        return (
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={perLine}
              onChange={(e) => setPerLine(e.target.checked)}
            />
            Reverse each line separately
          </label>
        );
      case "alphabetical-text-sorter":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
              aria-label="Sort order"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="asc">A → Z (Ascending)</option>
              <option value="desc">Z → A (Descending)</option>
            </select>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={naturalSort}
                onChange={(e) => setNaturalSort(e.target.checked)}
              />
              Natural numeric sort
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={caseSensitive}
                onChange={(e) => setCaseSensitive(e.target.checked)}
              />
              Case sensitive
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={dedupeOnSort}
                onChange={(e) => setDedupeOnSort(e.target.checked)}
              />
              Remove duplicates
            </label>
          </div>
        );
      case "random-line-shuffler":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Shuffle Again
            </button>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={skipEmpty}
                onChange={(e) => setSkipEmpty(e.target.checked)}
              />
              Ignore empty lines
            </label>
          </div>
        );
      case "text-repeater":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Repeat count:
              <input
                type="number"
                min={1}
                max={10000}
                value={repeatCount}
                onChange={(e) => setRepeatCount(Number(e.target.value) || 1)}
                className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Separator:
              <select
                value={repeatSeparator}
                onChange={(e) => setRepeatSeparator(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value={"\n"}>Newline</option>
                <option value=" ">Space</option>
                <option value=", ">Comma (, )</option>
                <option value="">None</option>
              </select>
            </label>
          </div>
        );
      case "text-splitter":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <select
              value={splitMode}
              onChange={(e) => setSplitMode(e.target.value as "delimiter" | "length")}
              aria-label="Split mode"
              className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="delimiter">Split by Delimiter</option>
              <option value="length">Split by Character Length</option>
            </select>
            {splitMode === "delimiter" ? (
              <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                Delimiter:
                <input
                  type="text"
                  value={splitDelimiter}
                  onChange={(e) => setSplitDelimiter(e.target.value)}
                  className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </label>
            ) : (
              <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                Chunk length:
                <input
                  type="number"
                  min={1}
                  max={1000}
                  value={chunkLength}
                  onChange={(e) => setChunkLength(Math.max(1, Number(e.target.value) || 1))}
                  className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
                />
              </label>
            )}
          </div>
        );
      case "text-joiner":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Join separator:
              <input
                type="text"
                value={joinDelimiter}
                onChange={(e) => setJoinDelimiter(e.target.value)}
                className="w-24 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={skipEmpty}
                onChange={(e) => setSkipEmpty(e.target.checked)}
              />
              Skip empty lines
            </label>
          </div>
        );
      case "text-compare":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Compare by:
            </span>
            {(["lines", "words", "chars"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setDiffMode(m)}
                className={`rounded-lg px-3 py-1 font-semibold capitalize transition-colors ${
                  diffMode === m
                    ? "bg-blue-600 text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        );
      case "lorem-ipsum-generator":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <select
              value={loremUnit}
              onChange={(e) =>
                setLoremUnit(e.target.value as "paragraphs" | "sentences" | "words")
              }
              aria-label="Lorem Ipsum unit"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value="paragraphs">Paragraphs</option>
              <option value="sentences">Sentences</option>
              <option value="words">Words</option>
            </select>
            <input
              type="number"
              min={1}
              max={100}
              value={loremCount}
              onChange={(e) => setLoremCount(Math.max(1, Number(e.target.value) || 1))}
              aria-label="Count"
              className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={startWithLorem}
                onChange={(e) => setStartWithLorem(e.target.checked)}
              />
              Start with &ldquo;Lorem ipsum...&rdquo;
            </label>
            <button
              type="button"
              onClick={() => setGenSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-700"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Generate
            </button>
          </div>
        );
      case "random-word-generator":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Words:
              <input
                type="number"
                min={1}
                max={500}
                value={randomWordCount}
                onChange={(e) => setRandomWordCount(Math.max(1, Number(e.target.value) || 1))}
                className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <select
              value={randomWordSep}
              onChange={(e) => setRandomWordSep(e.target.value)}
              aria-label="Word separator"
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
            >
              <option value=" ">Space</option>
              <option value={"\n"}>Newline</option>
              <option value=", ">Comma (, )</option>
            </select>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={randomWordCap}
                onChange={(e) => setRandomWordCap(e.target.checked)}
              />
              Capitalize
            </label>
            <button
              type="button"
              onClick={() => setGenSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-700"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Generate
            </button>
          </div>
        );
      case "random-sentence-generator":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Sentences:
              <input
                type="number"
                min={1}
                max={50}
                value={randomSentenceCount}
                onChange={(e) =>
                  setRandomSentenceCount(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
            <button
              type="button"
              onClick={() => setGenSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-700"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Generate
            </button>
          </div>
        );
      case "url-slug-generator":
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Separator:
              <select
                value={slugSeparator}
                onChange={(e) => setSlugSeparator(e.target.value as "-" | "_")}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="-">Hyphen (-)</option>
                <option value="_">Underscore (_)</option>
              </select>
            </label>
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              Max length (0 = unlimited):
              <input
                type="number"
                min={0}
                max={200}
                value={slugMaxLen}
                onChange={(e) => setSlugMaxLen(Math.max(0, Number(e.target.value) || 0))}
                className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
            </label>
          </div>
        );
      case "text-to-binary":
        return (
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={binarySpaceSep}
              onChange={(e) => setBinarySpaceSep(e.target.checked)}
            />
            Separate bytes with spaces
          </label>
        );
      default:
        return null;
    }
  };

  const controls = renderControls();

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          {tool.uiMode !== "generator" && (
            <>
              <PasteButton
                onPaste={(txt) => {
                  setErrorMsg(null);
                  setInput(txt);
                }}
                onError={(msg) => setErrorMsg(msg)}
              />
              {tool.supportsFileUpload && (
                <UploadButton
                  onFileText={(txt) => {
                    setErrorMsg(null);
                    setInput(txt);
                  }}
                  onError={(msg) => setErrorMsg(msg)}
                />
              )}
              {tool.sampleText && <SampleButton onSample={handleLoadSample} />}
            </>
          )}
          <ResetButton
            onReset={handleReset}
            disabled={!input && !compareInput && tool.uiMode !== "generator"}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(tool.uiMode === "transform" || tool.id === "text-compare") && (
            <button
              type="button"
              onClick={handleSwap}
              disabled={
                tool.id === "text-compare"
                  ? !input && !compareInput
                  : !computed.output
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
              <span>{tool.id === "text-compare" ? "Swap Sides" : "Use as Input"}</span>
            </button>
          )}

          {tool.uiMode === "analysis" && (
            <CopyButton
              text={analysisReportText}
              label="Copy Report"
              disabled={!input}
              onCopied={() => trackToolUsage(tool.slug, "copy")}
            />
          )}

          {tool.uiMode === "frequency" && (
            <CopyButton
              text={frequencyCsvText}
              label="Copy CSV"
              disabled={!frequencyCsvText}
              onCopied={() => trackToolUsage(tool.slug, "copy")}
            />
          )}

          {(tool.uiMode === "transform" ||
            tool.uiMode === "generator" ||
            tool.uiMode === "markdown") && (
            <>
              <CopyButton
                text={computed.output}
                onCopied={() => trackToolUsage(tool.slug, "copy")}
              />
              {tool.supportsDownload && (
                <DownloadButton
                  content={computed.output}
                  filename={`${tool.slug}-output.txt`}
                  onDownloaded={() => trackToolUsage(tool.slug, "download")}
                />
              )}
            </>
          )}
        </div>
      </div>

      {/* Tool-specific configuration */}
      {controls && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60">
          {controls}
        </div>
      )}

      {/* Error / Info Banner */}
      {activeError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{activeError}</span>
        </div>
      )}

      {!activeError && computed.infoNote && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-medium text-blue-800 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
          {computed.infoNote}
        </div>
      )}

      {/* Mode 1: Analysis */}
      {tool.uiMode === "analysis" && (
        <div className="space-y-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste your text here (supports English, Telugu, Hindi, emojis, and multiline text)..."
            aria-label="Text input"
            rows={10}
            className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 shadow-xs placeholder-slate-400 focus:border-blue-600 focus:outline-none sm:text-base dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-blue-400"
          />
          <AnalysisDashboard stats={inputStats} highlightId={tool.id} />
        </div>
      )}

      {/* Mode 2: Frequency / Keyword Density */}
      {tool.uiMode === "frequency" && frequencyData && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="freq-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Source Text
            </label>
            <textarea
              id="freq-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your article, essay, or copy here..."
              rows={12}
              className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 shadow-xs placeholder-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <StatisticsBar label="Input" text={debouncedInput} stats={inputStats} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {tool.id === "keyword-density-checker"
                  ? "Keyword Density Results"
                  : "Word Frequency Table"}
              </span>
              {tool.id === "keyword-density-checker" && targetKeyword.trim() && (
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  Target: {frequencyData.targetMatches} matches (
                  {frequencyData.targetDensity}%)
                </span>
              )}
            </div>

            <div className="max-h-[340px] overflow-y-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              {frequencyData.items.length === 0 ? (
                <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  Enter text on the left to inspect word frequencies.
                </p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                    <tr>
                      <th className="px-4 py-2.5">Term</th>
                      <th className="px-4 py-2.5 text-right">Count</th>
                      <th className="px-4 py-2.5 text-right">Density</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {frequencyData.items.map((row) => (
                      <tr key={row.word}>
                        <td className="px-4 py-2 font-medium text-slate-900 dark:text-slate-100">
                          {row.word}
                        </td>
                        <td className="px-4 py-2 text-right text-slate-600 dark:text-slate-300">
                          {row.count}
                        </td>
                        <td className="px-4 py-2 text-right font-medium text-blue-600 dark:text-blue-400">
                          {row.percentage}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Transform (Input -> Output) */}
      {tool.uiMode === "transform" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="transform-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Input Text
            </label>
            <textarea
              id="transform-input"
              value={input}
              onChange={(e) => {
                setErrorMsg(null);
                setInput(e.target.value);
              }}
              placeholder="Enter or paste your text here..."
              rows={11}
              className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 shadow-xs placeholder-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <StatisticsBar label="Input" text={debouncedInput} stats={inputStats} />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="transform-output"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Output Result
            </label>
            <textarea
              id="transform-output"
              readOnly
              value={computed.output}
              placeholder="Your transformed output will appear here..."
              rows={11}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
            <StatisticsBar label="Output" text={computed.output} />
          </div>
        </div>
      )}

      {/* Mode 4: Generator (Output only) */}
      {tool.uiMode === "generator" && (
        <div className="space-y-2">
          <label
            htmlFor="generator-output"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
          >
            Generated Output
          </label>
          <textarea
            id="generator-output"
            readOnly
            value={computed.output}
            rows={11}
            className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          />
          <StatisticsBar label="Output" text={computed.output} />
        </div>
      )}

      {/* Mode 5: Markdown to HTML */}
      {tool.uiMode === "markdown" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="md-input"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Markdown Input
            </label>
            <textarea
              id="md-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="# Heading&#10;&#10;Write **Markdown** here..."
              rows={13}
              className="w-full rounded-2xl border border-slate-300 bg-white p-4 font-mono text-sm leading-relaxed text-slate-900 shadow-xs placeholder-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            <StatisticsBar label="Markdown" text={debouncedInput} stats={inputStats} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Sanitized Output
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setMarkdownTab("preview")}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    markdownTab === "preview"
                      ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setMarkdownTab("html")}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    markdownTab === "html"
                      ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }`}
                >
                  HTML Source
                </button>
              </div>
            </div>

            {markdownTab === "preview" ? (
              <div
                className="prose prose-sm dark:prose-invert max-h-[340px] min-h-[300px] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 [&_h1]:mb-2 [&_h1]:text-xl [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-blue-600 [&_a]:underline [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:py-0.5 dark:[&_code]:bg-slate-800"
                dangerouslySetInnerHTML={{
                  __html:
                    computed.sanitizedHtml ||
                    '<p class="text-slate-400">Preview will appear here...</p>',
                }}
              />
            ) : (
              <textarea
                readOnly
                value={computed.output}
                rows={13}
                aria-label="Sanitized HTML source"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            )}
            <StatisticsBar label="HTML" text={computed.output} />
          </div>
        </div>
      )}

      {/* Mode 6: Text Compare / Diff */}
      {tool.uiMode === "compare" && diffResult && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <label
                htmlFor="compare-original"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Original Text
              </label>
              <textarea
                id="compare-original"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste original text..."
                rows={9}
                className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <StatisticsBar label="Original" text={debouncedInput} stats={inputStats} />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="compare-modified"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Modified Text
              </label>
              <textarea
                id="compare-modified"
                value={compareInput}
                onChange={(e) => setCompareInput(e.target.value)}
                placeholder="Paste modified text..."
                rows={9}
                className="w-full rounded-2xl border border-slate-300 bg-white p-4 text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <StatisticsBar label="Modified" text={debouncedCompare} />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 text-xs dark:border-slate-800">
              <span className="font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Differences
              </span>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  +{diffResult.addedCount} added
                </span>
                <span className="rounded-full bg-rose-50 px-2.5 py-0.5 font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                  -{diffResult.removedCount} removed
                </span>
              </div>
            </div>

            <pre className="max-h-[320px] overflow-auto whitespace-pre-wrap break-words font-mono text-xs leading-relaxed sm:text-sm">
              {diffResult.segments.map((seg, i) => {
                if (seg.added) {
                  return (
                    <ins
                      key={i}
                      className="rounded bg-emerald-100 px-0.5 text-emerald-900 no-underline dark:bg-emerald-950/80 dark:text-emerald-200"
                    >
                      {seg.value}
                    </ins>
                  );
                }
                if (seg.removed) {
                  return (
                    <del
                      key={i}
                      className="rounded bg-rose-100 px-0.5 text-rose-900 dark:bg-rose-950/80 dark:text-rose-200"
                    >
                      {seg.value}
                    </del>
                  );
                }
                return <span key={i}>{seg.value}</span>;
              })}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
