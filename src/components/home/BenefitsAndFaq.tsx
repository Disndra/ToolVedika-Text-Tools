import React from "react";
import {
  CheckCircle2,
  ChevronDown,
  Cpu,
  Globe,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";

const features = [
  {
    icon: Cpu,
    title: "100% Client-Side Processing",
    description:
      "Every word count, case conversion, diff check, and text transformation runs directly in your browser without sending your text to external servers.",
  },
  {
    icon: Globe,
    title: "Unicode, Emoji & Multilingual Ready",
    description:
      "Built with grapheme-cluster and Unicode-aware segmentation so English, Telugu, Hindi, accented characters, and emojis work accurately.",
  },
  {
    icon: Zap,
    title: "Instant Real-Time Output",
    description:
      "See results update as you type or paste, with smart debouncing for large documents so your browser stays fast and responsive.",
  },
  {
    icon: Shield,
    title: "Safe & Sanitized Previews",
    description:
      "HTML-stripping and Markdown-to-HTML previews sanitize markup with DOMPurify and never execute arbitrary scripts.",
  },
  {
    icon: Smartphone,
    title: "Desktop, Tablet & Mobile Ready",
    description:
      "Clean, responsive layouts with accessible keyboard controls, file upload, clipboard paste, and one-click download.",
  },
  {
    icon: CheckCircle2,
    title: "Free Forever, No Sign-Up",
    description:
      "Access all 50 text tools immediately without creating an account, installing software, or hitting paywalls.",
  },
];

export const homepageFaqs = [
  {
    question: "Are all 50 ToolVedika Text Tools free to use?",
    answer:
      "Yes. Every text analysis, case conversion, cleaning, manipulation, and generator tool on text.toolvedika.com is completely free with no registration required.",
  },
  {
    question: "Is my text sent to any server or stored permanently?",
    answer:
      "No. All text processing runs locally inside your web browser. We do not transmit your text to external services or store it on a server. Only your list of recently used tool links is saved locally in your browser.",
  },
  {
    question: "Do these tools support Telugu, Hindi, and emojis?",
    answer:
      "Yes. Our counters, case converters, cleaners, and text manipulators use Unicode-aware and grapheme-safe processing so Telugu, Hindi, accented Latin scripts, and multi-byte emojis are handled accurately.",
  },
  {
    question: "Can I upload a .txt file or download the output?",
    answer:
      "Yes. Most tools include Upload .txt, Paste from Clipboard, Sample Text, Copy Output, and Download .txt buttons.",
  },
  {
    question: "How does ToolVedika keep these tools free?",
    answer:
      "ToolVedika is supported by non-intrusive Google AdSense display advertising so all utilities remain free and accessible.",
  },
];

export function BenefitsAndFaq() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homepageFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqLd} />

      {/* Features & Benefits */}
      <section
        aria-labelledby="features-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="features-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
          >
            Why Use ToolVedika Text Tools?
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
            Designed for writers, students, SEO specialists, and developers who
            need fast, private text utilities.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQs */}
      <section
        aria-labelledby="faq-heading"
        className="border-t border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2
              id="faq-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Answers about privacy, Unicode support, and using ToolVedika Text
              Tools.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {homepageFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors open:bg-white dark:border-slate-800 dark:bg-slate-900 dark:open:bg-slate-900"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 dark:text-white">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
