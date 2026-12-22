import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the ToolVedika Text Tools Privacy Policy covering client-side text processing, cookies, analytics, and Google AdSense.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Applies to {siteConfig.domain} and associated ToolVedika utilities.
          </p>
        </header>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Client-Side Text Processing
          </h2>
          <p>
            All 50 text tools on {siteConfig.domain} run locally inside your web
            browser. Text you type, paste, or upload is never transmitted to our
            servers or stored permanently.
          </p>
        </section>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Local Preferences
          </h2>
          <p>
            Your browser&apos;s local storage is used only to remember your
            light/dark theme preference and your recently used tool shortcuts.
          </p>
        </section>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. Analytics &amp; Advertising
          </h2>
          <p>
            We use Google Tag Manager and Google AdSense to understand general
            traffic patterns and keep tools free. Analytics events never include
            user-entered text.
          </p>
        </section>
      </article>
    </div>
  );
}
