import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { TOOLS } from "@/config/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const lastModified = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about/", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/contact/", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/privacy/", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/terms/", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/cookie-policy/", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/disclaimer/", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/advertising-policy/", priority: 0.4, changeFrequency: "monthly" as const },
  ];

  const toolRoutes = TOOLS.map((tool) => ({
    path: `/${tool.slug}/`,
    priority: tool.isPopular ? 0.9 : 0.8,
    changeFrequency: "weekly" as const,
  }));

  return [...staticRoutes, ...toolRoutes].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
