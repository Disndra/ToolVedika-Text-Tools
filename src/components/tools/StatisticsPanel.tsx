import React from "react";
import { computeTextStats, formatDuration } from "@/lib/processors/analysis";
import type { TextStats } from "@/lib/processors/types";

export function StatisticsBar({
  label,
  text,
  stats: providedStats,
}: {
  label: string;
  text: string;
  stats?: TextStats;
}) {
  const stats = providedStats ?? computeTextStats(text);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
      <span className="font-semibold text-slate-800 dark:text-slate-200">
        {label}:
      </span>
      <span>
        <strong className="font-semibold text-slate-900 dark:text-white">
          {stats.words.toLocaleString()}
        </strong>{" "}
        words
      </span>
      <span>
        <strong className="font-semibold text-slate-900 dark:text-white">
          {stats.characters.toLocaleString()}
        </strong>{" "}
        chars
      </span>
      <span>
        <strong className="font-semibold text-slate-900 dark:text-white">
          {stats.charactersNoSpaces.toLocaleString()}
        </strong>{" "}
        no spaces
      </span>
      <span>
        <strong className="font-semibold text-slate-900 dark:text-white">
          {stats.lines.toLocaleString()}
        </strong>{" "}
        lines
      </span>
      <span>
        <strong className="font-semibold text-slate-900 dark:text-white">
          {stats.bytes.toLocaleString()}
        </strong>{" "}
        bytes
      </span>
    </div>
  );
}

export function AnalysisDashboard({
  stats,
  highlightId,
}: {
  stats: TextStats;
  highlightId?: string;
}) {
  const cards = [
    { id: "word-counter", label: "Words", value: stats.words.toLocaleString() },
    {
      id: "character-counter",
      label: "Characters (with spaces)",
      value: stats.characters.toLocaleString(),
    },
    {
      id: "char-no-spaces",
      label: "Characters (no spaces)",
      value: stats.charactersNoSpaces.toLocaleString(),
    },
    {
      id: "sentence-counter",
      label: "Sentences",
      value: stats.sentences.toLocaleString(),
    },
    {
      id: "paragraph-counter",
      label: "Paragraphs",
      value: stats.paragraphs.toLocaleString(),
    },
    {
      id: "line-counter",
      label: "Lines (Non-empty)",
      value: `${stats.lines.toLocaleString()} (${stats.nonEmptyLines.toLocaleString()})`,
    },
    {
      id: "reading-time-calculator",
      label: "Reading Time",
      value: formatDuration(stats.readingTimeSeconds),
    },
    {
      id: "speaking-time-calculator",
      label: "Speaking Time",
      value: formatDuration(stats.speakingTimeSeconds),
    },
    {
      id: "unique-words",
      label: "Unique Words",
      value: stats.uniqueWords.toLocaleString(),
    },
    {
      id: "avg-word-len",
      label: "Avg. Word Length",
      value: `${stats.averageWordLength} chars`,
    },
    {
      id: "avg-sent-len",
      label: "Avg. Sentence Length",
      value: `${stats.averageSentenceLength} words`,
    },
    {
      id: "utf8-bytes",
      label: "UTF-8 Size",
      value: `${stats.bytes.toLocaleString()} bytes`,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {cards.map((card) => {
          const isHighlighted = highlightId === card.id;
          return (
            <div
              key={card.label}
              className={`rounded-2xl border p-4 transition-colors ${
                isHighlighted
                  ? "border-blue-400 bg-blue-50/70 dark:border-blue-700 dark:bg-blue-950/40"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
              }`}
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </div>
              <div className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                {card.value}
              </div>
            </div>
          );
        })}
      </div>

      {stats.longestWord && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
          Longest word detected:{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            {stats.longestWord}
          </span>
        </div>
      )}
    </div>
  );
}
