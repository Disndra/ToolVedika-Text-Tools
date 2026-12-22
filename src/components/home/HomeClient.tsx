"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Globe,
  Search,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import {
  CATEGORY_INFO,
  TOOLS,
  getPopularTools,
  getToolBySlug,
  type ToolCategory,
  type ToolDefinition,
} from "@/config/tools";
import { getRecentToolSlugs } from "@/lib/recentTools";
import { ToolCard } from "@/components/tools/ToolCard";
import { AdBanner } from "@/components/ads/AdBanner";

const platformBenefits = [
  { icon: Sparkles, label: "50 Free Text Tools" },
  { icon: CheckCircle2, label: "No registration required" },
  { icon: Globe, label: "100% browser-based & private" },
  { icon: Zap, label: "Instant real-time results" },
  { icon: Smartphone, label: "Mobile & Unicode friendly" },
];

export function HomeClient() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "all">("all");
  const [recentTools, setRecentTools] = useState<ToolDefinition[]>([]);

  useEffect(() => {
    const slugs = getRecentToolSlugs();
    const resolved = slugs
      .map((s) => getToolBySlug(s))
      .filter((t): t is ToolDefinition => Boolean(t));
    setRecentTools(resolved);
  }, []);

  const popularTools = useMemo(() => getPopularTools(), []);
  const categories = Object.values(CATEGORY_INFO);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCategory =
        activeCategory === "all" || tool.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, activeCategory]);

  const isFiltering = query.trim().length > 0 || activeCategory !== "all";

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-14 sm:py-20 dark:border-slate-800 dark:bg-slate-950">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full stroke-slate-200/70 [mask-image:radial-gradient(60%_60%_at_50%_20%,white,transparent)] dark:stroke-slate-800/50"
        >
          <defs>
            <pattern
              id="hero-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>ToolVedika Text Utilities • 50 Free Browser Tools</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Free Online Text Tools
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Access free online text tools to count, format, convert, clean,
            compare and manipulate text instantly. No installation or
            registration required.
          </p>

          {/* Instant Filter Search Bar */}
          <div className="mx-auto mt-8 max-w-2xl">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 50 text tools (e.g., Word Counter, Case, Duplicate Lines, Diff)..."
                aria-label="Filter text tools"
                className="h-13 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-11 text-base text-slate-900 shadow-sm placeholder-slate-400 transition-colors focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-blue-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-7 text-xs font-medium text-slate-600 sm:text-sm dark:border-slate-800 dark:text-slate-400">
            {platformBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li key={benefit.label} className="inline-flex items-center gap-1.5">
                  <Icon
                    className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{benefit.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdBanner placement="heroBelow" variant="horizontal" />
      </div>

      {/* Recently Used Tools (Local Storage) */}
      {!isFiltering && recentTools.length > 0 && (
        <section
          aria-labelledby="recent-tools-heading"
          className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h2
              id="recent-tools-heading"
              className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
            >
              Recently Used Tools
            </h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Popular Text Tools */}
      {!isFiltering && (
        <section
          aria-labelledby="popular-tools-heading"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14"
        >
          <div>
            <h2
              id="popular-tools-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              Popular Text Tools
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Jump straight into the most frequently used writing, formatting,
              and comparison utilities.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popularTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdBanner placement="midContent" variant="responsive" />
      </div>

      {/* All 50 Tools with Category Filter & Grouping */}
      <section
        id="all-tools"
        aria-labelledby="all-tools-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              id="all-tools-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              {isFiltering
                ? `Filtered Text Tools (${filteredTools.length})`
                : "Browse All 50 Text Tools by Category"}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Filter by category or search above to find the exact text utility
              you need.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeCategory === "all"
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              All ({TOOLS.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  activeCategory === cat.id
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {isFiltering ? (
          filteredTools.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                No text tools matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("all");
                }}
                className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          )
        ) : (
          <div className="mt-10 space-y-12">
            {categories.map((cat) => {
              const catTools = TOOLS.filter((t) => t.category === cat.id);
              return (
                <div key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-24">
                  <div className="mb-5 border-b border-slate-200 pb-3 dark:border-slate-800">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {cat.label}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {cat.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {catTools.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
