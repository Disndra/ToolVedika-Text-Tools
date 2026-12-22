import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for ToolVedika Text Tools utilities and outputs.",
  alternates: {
    canonical: "/disclaimer/",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Disclaimer" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Disclaimer
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Applies to {siteConfig.domain}.
          </p>
        </header>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <p>
            While we strive for high accuracy across word counting, reading time
            estimates, diff comparisons, and format conversions, results are
            intended for general informational and productivity use.
          </p>
        </section>
      </article>
    </div>
  );
}
