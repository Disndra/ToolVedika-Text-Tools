import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { TOOLS } from "@/config/tools";
import { HomeClient } from "@/components/home/HomeClient";
import { BenefitsAndFaq } from "@/components/home/BenefitsAndFaq";
import { AdBanner } from "@/components/ads/AdBanner";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: siteConfig.homepageTitle,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Free Online Text Tools on ToolVedika",
    itemListElement: TOOLS.slice(0, 12).map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${baseUrl}/${tool.slug}/`,
    })),
  };

  return (
    <>
      <JsonLd data={itemListLd} />
      <HomeClient />
      <BenefitsAndFaq />
      <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <AdBanner placement="footerAbove" variant="horizontal" />
      </div>
    </>
  );
}
