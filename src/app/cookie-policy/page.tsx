import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy for ToolVedika Text Tools explaining essential storage, analytics, and advertising cookies.",
  alternates: {
    canonical: "/cookie-policy/",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Cookie Policy" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Cookie Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            How {siteConfig.domain} uses browser storage and cookies.
          </p>
        </header>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <p>
            We use browser local storage for theme preferences and recently used
            tools. Third-party services such as Google Analytics/Tag Manager and
            Google AdSense may set cookies according to their respective
            policies.
          </p>
        </section>
      </article>
    </div>
  );
}
