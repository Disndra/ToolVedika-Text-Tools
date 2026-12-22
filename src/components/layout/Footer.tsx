import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CATEGORY_INFO, getPopularTools } from "@/config/tools";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const popularTools = getPopularTools().slice(0, 6);
  const categories = Object.values(CATEGORY_INFO);

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Logo size={34} />
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              ToolVedika Text Tools provides 50 free, fast, privacy-first
              browser utilities to count, format, convert, clean, and compare
              text without registration.
            </p>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
              {siteConfig.footerTagline}
            </p>
          </div>

          {/* Popular Text Tools */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Popular Text Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={`/${tool.slug}/`}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#all-tools"
                  className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Browse All 50 Tools &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* ToolVedika Platforms */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              ToolVedika Platforms
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.ecosystem.map((platform) => (
                <li key={platform.href}>
                  {platform.current ? (
                    <span className="font-semibold text-blue-600 dark:text-blue-400">
                      {platform.name} (Active)
                    </span>
                  ) : (
                    <a
                      href={platform.href}
                      className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                    >
                      <span>{platform.name}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Categories
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/#cat-${cat.id}`}
                    className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Company &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about/"
                  className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  Contact Us
                </Link>
              </li>
              {siteConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>Every Tool. One Place.</p>
        </div>
      </div>
    </footer>
  );
}
