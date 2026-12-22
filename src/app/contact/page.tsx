import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the ToolVedika team for text tool suggestions, bug reports, privacy questions, or advertising inquiries.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  const email = siteConfig.contact.email.trim();
  const socials = [
    { label: "GitHub", href: siteConfig.social.github.trim() },
    { label: "X (Twitter)", href: siteConfig.social.twitter.trim() },
    { label: "LinkedIn", href: siteConfig.social.linkedin.trim() },
  ].filter((s) => Boolean(s.href));

  const hasAnyChannel = Boolean(email) || socials.length > 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Contact Us
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Have a suggestion for a new text utility, feedback on an existing
            tool, or a privacy inquiry? Reach out to the ToolVedika team.
          </p>
        </header>

        {hasAnyChannel ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {email && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                  <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>Email</span>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  For support, tool requests, or policy inquiries:
                </p>
                <a
                  href={`mailto:${email}`}
                  className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  {email}
                </a>
              </div>
            )}
            {socials.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Social Channels
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <div>
              <p>
                You can also visit the main{" "}
                <a
                  href="https://toolvedika.com/contact/"
                  className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  ToolVedika Contact Page
                </a>{" "}
                or review our{" "}
                <Link
                  href="/privacy/"
                  className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
