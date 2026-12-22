import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Advertising Policy",
  description:
    "Advertising Policy for ToolVedika Text Tools and Google AdSense placements.",
  alternates: {
    canonical: "/advertising-policy/",
  },
};

export default function AdvertisingPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Advertising Policy" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Advertising Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            How advertising keeps {siteConfig.domain} free.
          </p>
        </header>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <p>
            ToolVedika Text Tools is supported by Google AdSense. Ad placements
            are clearly labeled, separated from interactive controls to avoid
            accidental clicks, and reserve space to minimize layout shifts.
          </p>
        </section>
      </article>
    </div>
  );
}
