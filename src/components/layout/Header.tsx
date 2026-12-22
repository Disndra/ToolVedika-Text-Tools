"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { CATEGORY_INFO, TOOLS } from "@/config/tools";
import { Logo } from "@/components/ui/Logo";
import { useTheme } from "@/components/ui/ThemeProvider";
import { ToolIcon } from "@/components/tools/ToolIcon";

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const catDropdownRef = useRef<HTMLDivElement>(null);
  const ecoDropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const categories = Object.values(CATEGORY_INFO);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return TOOLS.filter((t) => t.isPopular).slice(0, 8);
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 12);
  }, [query]);

  useEffect(() => {
    setMobileOpen(false);
    setCategoriesOpen(false);
    setEcosystemOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 20);
    } else {
      setQuery("");
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        catDropdownRef.current &&
        !catDropdownRef.current.contains(e.target as Node)
      ) {
        setCategoriesOpen(false);
      }
      if (
        ecoDropdownRef.current &&
        !ecoDropdownRef.current.contains(e.target as Node)
      ) {
        setEcosystemOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCategoriesOpen(false);
        setEcosystemOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-[68px] sm:gap-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/"
              aria-label="ToolVedika Text Tools Home"
              className="min-w-0 shrink rounded-lg focus-visible:outline-2"
            >
              <Logo size={44} />
            </Link>
            <span className="hidden rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 sm:inline-flex dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
              Text Tools
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/")
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              Home
            </Link>

            <Link
              href="/#all-tools"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              All 50 Tools
            </Link>

            {/* Text Categories Dropdown */}
            <div className="relative" ref={catDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setCategoriesOpen((prev) => !prev);
                  setEcosystemOpen(false);
                }}
                aria-expanded={categoriesOpen}
                aria-haspopup="true"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {categoriesOpen && (
                <div className="absolute left-0 mt-2 w-[360px] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <p className="mb-2 border-b border-slate-100 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    Text Tool Categories
                  </p>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/#cat-${cat.id}`}
                        onClick={() => setCategoriesOpen(false)}
                        className="block rounded-xl px-3 py-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {cat.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {cat.description}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cross-Platform Ecosystem Dropdown */}
            <div className="relative" ref={ecoDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setEcosystemOpen((prev) => !prev);
                  setCategoriesOpen(false);
                }}
                aria-expanded={ecosystemOpen}
                aria-haspopup="true"
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <span>Platforms</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    ecosystemOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {ecosystemOpen && (
                <div className="absolute right-0 mt-2 w-[320px] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <p className="mb-2 border-b border-slate-100 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    ToolVedika Ecosystem
                  </p>
                  <div className="space-y-1">
                    {siteConfig.ecosystem.map((platform) =>
                      platform.current ? (
                        <div
                          key={platform.href}
                          className="flex items-center justify-between rounded-xl bg-blue-50 px-3 py-2 dark:bg-blue-950/60"
                        >
                          <div>
                            <div className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                              {platform.name}
                            </div>
                            <div className="text-xs text-blue-600/80 dark:text-blue-400/80">
                              {platform.description}
                            </div>
                          </div>
                          <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                            Active
                          </span>
                        </div>
                      ) : (
                        <a
                          key={platform.href}
                          href={platform.href}
                          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <div>
                            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">
                              {platform.name}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {platform.description}
                            </div>
                          </div>
                          <ExternalLink
                            className="h-3.5 w-3.5 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                        </a>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/about")
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              About
            </Link>

            <Link
              href="/contact/"
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/contact")
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search text tools"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 sm:h-10 sm:w-auto sm:gap-2 sm:px-3 sm:text-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800"
            >
              <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span className="hidden sm:inline">Search tools...</span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500 xl:inline-block dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 sm:h-10 sm:w-10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 sm:h-10 sm:w-10 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950">
            <nav aria-label="Mobile navigation" className="space-y-1">
              <Link
                href="/"
                className="block rounded-xl px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Home
              </Link>
              <Link
                href="/#all-tools"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                All 50 Text Tools
              </Link>
              <Link
                href="/about/"
                className="block rounded-xl px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                About Us
              </Link>
              <Link
                href="/contact/"
                className="block rounded-xl px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                Contact Us
              </Link>
            </nav>

            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                ToolVedika Platforms
              </p>
              <div className="grid grid-cols-2 gap-2">
                {siteConfig.ecosystem.map((platform) =>
                  platform.current ? (
                    <span
                      key={platform.href}
                      className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                    >
                      <span>{platform.name}</span>
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    </span>
                  ) : (
                    <a
                      key={platform.href}
                      href={platform.href}
                      className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300"
                    >
                      <span>{platform.name}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Text Tools"
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 backdrop-blur-xs sm:pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 50 text tools (e.g. word counter, diff, slug, markdown)..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none sm:text-base dark:text-white"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {searchResults.length === 0 ? (
                <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No text tools matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {searchResults.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        href={`/${tool.slug}/`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                            <ToolIcon name={tool.icon} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                              {tool.name}
                            </div>
                            <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                              {tool.shortDescription}
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
