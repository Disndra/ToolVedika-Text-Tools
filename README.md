# ToolVedika Text Tools (`text.toolvedika.com`)

A complete, production-ready Next.js (App Router, TypeScript, Tailwind CSS v4) static web application providing **50 client-side text tools** under the ToolVedika ecosystem.

## Features

- **50 Functional Text Tools** across 5 categories:
  - **Text Analysis (10):** Word Counter, Character Counter, Sentence Counter, Paragraph Counter, Line Counter, Reading Time Calculator, Speaking Time Calculator, Word Frequency Counter, Keyword Density Checker, Text Statistics Analyzer
  - **Text Case Conversion (10):** Uppercase, Lowercase, Title Case, Sentence Case, Capitalize Each Word, Alternating Case, Inverse Case, Camel Case, Snake Case, Kebab Case
  - **Text Cleaning & Formatting (10):** Remove Duplicate Lines, Remove Extra Spaces, Remove Empty Lines, Remove Line Breaks, Remove Special Characters, Remove Numbers from Text, Remove HTML Tags, Text Trimmer, Add Line Numbers, Add Prefix and Suffix
  - **Text Manipulation (10):** Find and Replace, Reverse Text, Reverse Words, Reverse Lines, Alphabetical Text Sorter, Random Line Shuffler, Text Repeater, Text Splitter, Text Joiner, Text Comparison and Diff Checker
  - **Text Generators & Converters (10):** Lorem Ipsum Generator, Random Word Generator, Random Sentence Generator, URL Slug Generator, Markdown to HTML (DOMPurify-sanitized), HTML to Markdown, Text to Binary (UTF-8), Binary to Text, Text to Morse Code, Morse Code to Text
- **100% Client-Side & Privacy-First:** Zero backend or API calls; Unicode, emoji, Telugu, and Hindi support via `Intl.Segmenter` and Unicode-aware regexes.
- **SEO & Static Export:** Static HTML export (`out/`), unique metadata, canonical URLs, Open Graph, Twitter Cards, `sitemap.xml`, `robots.txt`, and JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `WebApplication`, `FAQPage`).
- **ToolVedika Ecosystem:** Matches ToolVedika branding, light/dark theme, GTM (`GTM-W674VXHR`), AdSense (`ca-pub-8232118766864640`), and cross-platform navigation.

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Cloudflare Pages Deployment

- **Project name:** `toolvedika-text-tools`
- **Production branch:** `main`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Custom domain:** `text.toolvedika.com`
- **Node.js compatibility:** Compatible with Node.js 20+ and Node.js 22
# ToolVedika-Text-Tools
