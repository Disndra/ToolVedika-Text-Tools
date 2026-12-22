import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import {
  CATEGORY_INFO,
  TOOLS,
  getToolBySlug,
} from "@/config/tools";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolIcon } from "@/components/tools/ToolIcon";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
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

  const jsonLdItems = [breadcrumbLd, webAppLd];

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

      <div className="mt-10">
        <AdBanner placement="footerAbove" variant="horizontal" />
      </div>
    </div>
  );
}
