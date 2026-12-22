export const siteConfig = {
  name: "ToolVedika",
  siteName: "ToolVedika Text Tools",
  shortName: "ToolVedika Text",
  domain: "text.toolvedika.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://text.toolvedika.com",
  tagline: "Free Online Text Tools",
  footerTagline: "Making everyday digital tasks simpler.",
  homepageTitle: "Free Online Text Tools – Count, Format, Convert & Compare | ToolVedika",
  description:
    "Access free online text tools to count, format, convert, clean, compare and manipulate text instantly. No installation or registration required.",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  },
  social: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
    twitter: process.env.NEXT_PUBLIC_TWITTER_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  },
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-W674VXHR",
    enabled: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS !== "false",
  },
  ads: {
    enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
    client:
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-8232118766864640",
    slots: {
      heroBelow: process.env.NEXT_PUBLIC_AD_SLOT_HERO_BELOW || "",
      midContent: process.env.NEXT_PUBLIC_AD_SLOT_MID_CONTENT || "",
      inToolTop: process.env.NEXT_PUBLIC_AD_SLOT_INTOOL_TOP || "",
      inToolBottom: process.env.NEXT_PUBLIC_AD_SLOT_INTOOL_BOTTOM || "",
      sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || "",
      footerAbove: process.env.NEXT_PUBLIC_AD_SLOT_FOOTER_ABOVE || "",
    },
  },
  ecosystem: [
    {
      name: "Home",
      description: "Central hub for all ToolVedika utilities",
      href: "https://toolvedika.com",
      current: false,
    },
    {
      name: "PDF Tools",
      description: "Merge, split, compress & convert PDF files",
      href: "https://pdf.toolvedika.com",
      current: false,
    },
    {
      name: "Image Tools",
      description: "Compress, resize, crop & convert images",
      href: "https://image.toolvedika.com",
      current: false,
    },
    {
      name: "Developer Tools",
      description: "Formatters, validators, encoders & dev utilities",
      href: "https://code.toolvedika.com",
      current: false,
    },
    {
      name: "Calculator Tools",
      description: "Financial, health, math & unit calculators",
      href: "https://calc.toolvedika.com",
      current: false,
    },
    {
      name: "Text Tools",
      description: "50+ free text analysis, formatting & conversion tools",
      href: "https://text.toolvedika.com",
      current: true,
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Terms & Conditions", href: "/terms/" },
    { label: "Cookie Policy", href: "/cookie-policy/" },
    { label: "Disclaimer", href: "/disclaimer/" },
    { label: "Advertising Policy", href: "/advertising-policy/" },
  ],
} as const;

export type AdPlacement = keyof typeof siteConfig.ads.slots;

export function getAdSlotId(placement: AdPlacement): string | null {
  if (!siteConfig.ads.enabled) return null;
  const slot = siteConfig.ads.slots[placement]?.trim();
  return slot ? slot : null;
}
