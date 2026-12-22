import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  CATEGORY_INFO,
  TOOLS,
  getRelatedTools,
  getToolBySlug,
} from "@/config/tools";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolIcon } from "@/components/tools/ToolIcon";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import { ToolCard } from "@/components/tools/ToolCard";
import { AdBanner } from "@/components/ads/AdBanner";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const canonicalPath = `/${tool.slug}/`;
  const canonicalUrl = `${siteConfig.url.replace(/\/+$/, "")}${canonicalPath}`;

  return {
    title: tool.seo.title,
    description: tool.seo.description,
    keywords: tool.keywords,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: siteConfig.siteName,
      title: tool.seo.title,
      description: tool.seo.description,
    },
    twitter: {
      card: "summary_large_image",
      title: tool.seo.title,
      description: tool.seo.description,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const category = CATEGORY_INFO[tool.category];
  const relatedTools = getRelatedTools(tool);
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const pageUrl = `${baseUrl}/${tool.slug}/`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.label,
        item: `${baseUrl}/#cat-${category.id}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name,
        item: pageUrl,
      },
    ],
  };

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: pageUrl,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: tool.seo.description,
  };

  const faqLd =
    tool.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tool.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const jsonLdItems = faqLd
    ? [breadcrumbLd, webAppLd, faqLd]
    : [breadcrumbLd, webAppLd];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <JsonLd data={jsonLdItems} />

      <Breadcrumbs
        items={[
          { label: category.label, href: `/#cat-${category.id}` },
          { label: tool.name },
        ]}
      />

      {/* Tool Header */}
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <ToolIcon name={tool.icon} className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {tool.name}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {tool.detailedDescription}
            </p>
          </div>
        </div>
      </header>

      <AdBanner placement="inToolTop" variant="horizontal" />

      {/* Interactive Tool Workspace */}
      <ToolWorkspace tool={tool} />

      <AdBanner placement="inToolBottom" variant="responsive" />

      {/* How to Use, Features & Use Cases */}
      <section
        aria-label="Tool guide and details"
        className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            How to Use {tool.name}
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {tool.howToUse.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Key Features
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {tool.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Common Use Cases
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {tool.useCases.map((uc) => (
              <li key={uc}>{uc}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-tools-heading" className="mt-12">
          <h2
            id="related-tools-heading"
            className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
          >
            Related Text Tools
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.id} tool={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Tool FAQs */}
      {tool.faqs.length > 0 && (
        <section aria-labelledby="tool-faq-heading" className="mt-12">
          <h2
            id="tool-faq-heading"
            className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-5 space-y-3">
            {tool.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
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
        </section>
      )}

      <div className="mt-10">
        <AdBanner placement="footerAbove" variant="horizontal" />
      </div>
    </div>
  );
}
