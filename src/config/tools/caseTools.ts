import type { ToolDefinition } from "./types";

export const CASE_TOOLS: ToolDefinition[] = [
  {
    id: "uppercase-converter",
    name: "Uppercase Converter",
    slug: "uppercase-converter",
    category: "case-conversion",
    icon: "CaseUpper",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription: "Convert all letters in your text to UPPERCASE instantly.",
    detailedDescription:
      "Transform any text to uppercase letters while preserving numbers, punctuation, emojis, and line breaks.",
    sampleText: "convert this headline and notice to uppercase.",
    keywords: ["uppercase converter", "to uppercase", "all caps converter"],
    seo: {
      title: "Uppercase Converter — Convert Text to ALL CAPS Online",
      description:
        "Convert any text to UPPERCASE instantly in your browser. Preserves formatting, numbers, and Unicode characters.",
    },
    howToUse: [
      "Paste or type your text in the input box.",
      "Copy the converted UPPERCASE output or download it as a .txt file.",
    ],
    features: [
      "Instant real-time conversion",
      "Preserves line breaks, punctuation, and Unicode characters",
    ],
    useCases: [
      "Formatting headings, labels, or constant names",
      "Standardizing spreadsheet codes or SKU prefixes",
    ],
    relatedSlugs: ["lowercase-converter", "title-case-converter", "inverse-case-converter"],
    faqs: [
      {
        question: "Does it affect numbers or special symbols?",
        answer: "No. Numbers, punctuation, emojis, and spacing remain untouched.",
      },
    ],
  },
  {
    id: "lowercase-converter",
    name: "Lowercase Converter",
    slug: "lowercase-converter",
    category: "case-conversion",
    icon: "CaseLower",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription: "Convert all uppercase letters in your text to lowercase.",
    detailedDescription:
      "Quickly normalize ALL CAPS or mixed-case text into clean lowercase letters with one click.",
    sampleText: "THIS TEXT WAS ACCIDENTALLY TYPED WITH CAPS LOCK ON.",
    keywords: ["lowercase converter", "to lowercase", "small letters converter"],
    seo: {
      title: "Lowercase Converter — Convert Text to lowercase Online",
      description:
        "Convert uppercase or mixed-case text to lowercase letters instantly. Free, private, and Unicode-safe.",
    },
    howToUse: [
      "Paste your text into the editor.",
      "Copy the lowercase output immediately.",
    ],
    features: [
      "Locale-aware lowercase conversion",
      "Handles large text blocks smoothly",
    ],
    useCases: [
      "Fixing accidental Caps Lock typing",
      "Normalizing email addresses, tags, or usernames",
    ],
    relatedSlugs: ["uppercase-converter", "sentence-case-converter", "title-case-converter"],
    faqs: [
      {
        question: "Can I upload a text file to convert?",
        answer: "Yes, use the Upload .txt button to load a file directly.",
      },
    ],
  },
  {
    id: "title-case-converter",
    name: "Title Case Converter",
    slug: "title-case-converter",
    category: "case-conversion",
    icon: "Heading",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Format headlines and titles with smart capitalization for major and minor words.",
    detailedDescription:
      "Convert headings, blog titles, and book names to proper Title Case. Optionally keeps minor words (a, an, the, in, of, and) lowercase unless they start or end a line.",
    sampleText: "how to write clear and engaging titles for the web",
    keywords: ["title case converter", "headline capitalization", "title case online"],
    seo: {
      title: "Title Case Converter — Smart Headline Capitalization",
      description:
        "Convert text to proper Title Case with smart handling of minor words like 'a', 'the', 'and', and 'of'.",
    },
    howToUse: [
      "Enter your headline or list of titles.",
      "Toggle 'Keep minor words lowercase' depending on your style guide.",
      "Copy the formatted title.",
    ],
    features: [
      "Smart minor-word handling for AP/Chicago style headlines",
      "Always capitalizes the first and last word of each line",
    ],
    useCases: [
      "Formatting blog post titles, YouTube titles, and email subject lines",
      "Standardizing book and paper headings",
    ],
    relatedSlugs: ["capitalize-each-word", "sentence-case-converter", "uppercase-converter"],
    faqs: [
      {
        question: "What is the difference between Title Case and Capitalize Each Word?",
        answer:
          "Title Case keeps short minor words like 'and', 'of', and 'the' lowercase in the middle of a title, while Capitalize Each Word capitalizes every single word.",
      },
    ],
  },
  {
    id: "sentence-case-converter",
    name: "Sentence Case Converter",
    slug: "sentence-case-converter",
    category: "case-conversion",
    icon: "Type",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Capitalize the first letter of each sentence while converting the rest to lowercase.",
    detailedDescription:
      "Turn shouted ALL CAPS paragraphs or messy mixed-case notes into clean, readable sentence case.",
    sampleText:
      "THIS IS THE FIRST SENTENCE. here is the SECOND sentence! does it handle questions? YES, IT DOES.",
    keywords: ["sentence case converter", "sentence case online", "fix caps lock text"],
    seo: {
      title: "Sentence Case Converter — Clean Sentence Capitalization",
      description:
        "Convert text to Sentence case by capitalizing the first letter of every sentence and lowercasing the rest.",
    },
    howToUse: [
      "Paste your text into the input panel.",
      "Sentence boundaries (. ! ? and new lines) are capitalized automatically.",
    ],
    features: [
      "Detects sentence endings across periods, question marks, exclamation marks, and newlines",
      "Preserves spacing and punctuation",
    ],
    useCases: [
      "Cleaning up ALL CAPS notes or transcripts",
      "Formatting bullet lists and descriptions",
    ],
    relatedSlugs: ["title-case-converter", "lowercase-converter", "capitalize-each-word"],
    faqs: [
      {
        question: "Does it capitalize after question marks and exclamation points?",
        answer: "Yes, it capitalizes the first letter after periods, question marks, exclamation marks, and line breaks.",
      },
    ],
  },
  {
    id: "capitalize-each-word",
    name: "Capitalize Each Word",
    slug: "capitalize-each-word",
    category: "case-conversion",
    icon: "CaseSensitive",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Capitalize the first letter of every word in your text.",
    detailedDescription:
      "Capitalize the initial character of every whitespace-separated word while keeping the rest of your formatting intact.",
    sampleText: "john doe | senior product designer | new york",
    keywords: ["capitalize each word", "capitalize first letter", "proper case"],
    seo: {
      title: "Capitalize Each Word — Proper Case Text Converter",
      description:
        "Capitalize the first letter of every word in names, lists, and headings instantly in your browser.",
    },
    howToUse: [
      "Type or paste your text.",
      "Copy the capitalized output.",
    ],
    features: [
      "Unicode-safe first-character capitalization",
      "Preserves line breaks and punctuation",
    ],
    useCases: [
      "Formatting full names, city names, and product titles",
      "Cleaning imported contact lists",
    ],
    relatedSlugs: ["title-case-converter", "sentence-case-converter", "uppercase-converter"],
    faqs: [
      {
        question: "Does it lowercase the rest of each word?",
        answer:
          "It capitalizes the first character of each word while leaving existing characters intact; pair with Lowercase Converter first if you want strict normalization.",
      },
    ],
  },
  {
    id: "alternating-case-converter",
    name: "Alternating Case Converter",
    slug: "alternating-case-converter",
    category: "case-conversion",
    icon: "Sparkles",
    uiMode: "transform",
    supportsFileUpload: false,
    supportsDownload: true,
    shortDescription:
      "Convert text into aLtErNaTiNg cAsE (spongebob/mocking case) instantly.",
    detailedDescription:
      "Alternate between lowercase and uppercase letters across your text, with an option to start with uppercase or lowercase.",
    sampleText: "Alternating case is fun for playful social media replies.",
    keywords: ["alternating case", "spongebob case", "mocking text converter"],
    seo: {
      title: "Alternating Case Converter — aLtErNaTiNg TeXt Generator",
      description:
        "Convert normal text into alternating uppercase and lowercase letters instantly.",
    },
    howToUse: [
      "Enter your text.",
      "Choose whether to start with lowercase or uppercase.",
      "Copy the result.",
    ],
    features: [
      "Option to start with uppercase or lowercase",
      "Skips spaces and punctuation so letter alternation stays consistent",
    ],
    useCases: [
      "Creating playful social media posts and memes",
      "Testing case-insensitive parsers",
    ],
    relatedSlugs: ["inverse-case-converter", "uppercase-converter", "reverse-text"],
    faqs: [
      {
        question: "Do spaces break the alternating pattern?",
        answer: "No, spaces and punctuation are skipped so letters alternate cleanly.",
      },
    ],
  },
  {
    id: "inverse-case-converter",
    name: "Inverse Case Converter",
    slug: "inverse-case-converter",
    category: "case-conversion",
    icon: "ArrowUpDown",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Swap uppercase letters to lowercase and lowercase letters to uppercase.",
    detailedDescription:
      "Invert the case of every letter in your text—perfect for fixing text typed when Caps Lock was accidentally enabled.",
    sampleText: "hELLO wORLD! tHIS WAS TYPED WITH cAPS lOCK ON.",
    keywords: ["inverse case", "toggle case", "swap case", "invert caps"],
    seo: {
      title: "Inverse Case Converter — Toggle & Swap Letter Case",
      description:
        "Invert uppercase and lowercase letters instantly. Fix accidental Caps Lock text in one click.",
    },
    howToUse: [
      "Paste the text whose case you want to invert.",
      "Copy the swapped-case output.",
    ],
    features: [
      "Grapheme-safe case swapping",
      "Preserves numbers, symbols, and whitespace",
    ],
    useCases: [
      "Fixing sentences typed with Caps Lock on",
      "Toggling case in code identifiers",
    ],
    relatedSlugs: ["alternating-case-converter", "lowercase-converter", "uppercase-converter"],
    faqs: [
      {
        question: "What happens to characters without case, like numbers or emojis?",
        answer: "They remain completely unchanged.",
      },
    ],
  },
  {
    id: "camel-case-converter",
    name: "Camel Case Converter",
    slug: "camel-case-converter",
    category: "case-conversion",
    icon: "Code2",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Convert phrases, snake_case, or kebab-case into camelCase or PascalCase.",
    detailedDescription:
      "Convert multi-word strings, headings, snake_case, or kebab-case lines into clean camelCase (or PascalCase) for JavaScript, TypeScript, and Java.",
    sampleText: "user profile settings\nfirst_name\napi-response-code",
    keywords: ["camel case converter", "camelCase", "PascalCase converter"],
    seo: {
      title: "Camel Case Converter — Convert Text to camelCase & PascalCase",
      description:
        "Convert plain text, snake_case, or kebab-case into camelCase or PascalCase line by line.",
    },
    howToUse: [
      "Enter one or more variable names or phrases (one per line).",
      "Optionally toggle PascalCase if you want the first letter capitalized.",
      "Copy the converted identifiers.",
    ],
    features: [
      "Processes each line independently for batch conversion",
      "Supports PascalCase mode",
    ],
    useCases: [
      "Naming JavaScript, TypeScript, and Java variables or methods",
      "Converting JSON keys or CSS names to JS properties",
    ],
    relatedSlugs: ["snake-case-converter", "kebab-case-converter", "url-slug-generator"],
    faqs: [
      {
        question: "Can it convert multiple lines at once?",
        answer: "Yes, each line is converted independently into its own camelCase identifier.",
      },
    ],
  },
  {
    id: "snake-case-converter",
    name: "Snake Case Converter",
    slug: "snake-case-converter",
    category: "case-conversion",
    icon: "Minus",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Convert text, camelCase, or kebab-case into snake_case or SCREAMING_SNAKE_CASE.",
    detailedDescription:
      "Transform phrases and identifiers into snake_case for Python, SQL columns, and environment variables.",
    sampleText: "userProfileSettings\nFirst Name\nmax-retry-count",
    keywords: ["snake case converter", "snake_case", "screaming snake case"],
    seo: {
      title: "Snake Case Converter — Convert Text to snake_case",
      description:
        "Convert phrases, camelCase, and kebab-case into snake_case or SCREAMING_SNAKE_CASE instantly.",
    },
    howToUse: [
      "Paste phrases or identifiers (one per line).",
      "Toggle SCREAMING_SNAKE_CASE for uppercase constants.",
    ],
    features: [
      "Splits camelCase, spaces, and hyphens automatically",
      "Supports SCREAMING_SNAKE_CASE option",
    ],
    useCases: [
      "Naming Python variables, SQL table columns, and .env keys",
      "Batch-converting spreadsheet headers",
    ],
    relatedSlugs: ["camel-case-converter", "kebab-case-converter", "lowercase-converter"],
    faqs: [
      {
        question: "Does it handle camelCase input like userProfile?",
        answer: "Yes, camelCase boundaries are automatically split into user_profile.",
      },
    ],
  },
  {
    id: "kebab-case-converter",
    name: "Kebab Case Converter",
    slug: "kebab-case-converter",
    category: "case-conversion",
    icon: "Link2",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Convert phrases, camelCase, or snake_case into kebab-case for CSS, URLs, and filenames.",
    detailedDescription:
      "Convert spaces, underscores, and camelCase identifiers into clean lowercase kebab-case strings.",
    sampleText: "Primary Button Style\nuserProfileCard\nheader_nav_link",
    keywords: ["kebab case converter", "kebab-case", "hyphen case converter"],
    seo: {
      title: "Kebab Case Converter — Convert Text to kebab-case",
      description:
        "Convert phrases, camelCase, and snake_case to kebab-case for CSS classes, URLs, and filenames.",
    },
    howToUse: [
      "Enter text or identifiers (one per line).",
      "Copy the hyphen-separated kebab-case output.",
    ],
    features: [
      "Converts spaces, underscores, and camelCase boundaries to hyphens",
      "Supports batch line-by-line conversion",
    ],
    useCases: [
      "Creating CSS class names and custom HTML attributes",
      "Formatting clean filenames and route segments",
    ],
    relatedSlugs: ["url-slug-generator", "snake-case-converter", "camel-case-converter"],
    faqs: [
      {
        question: "How is Kebab Case different from URL Slug Generator?",
        answer:
          "Kebab Case converts each line independently and preserves camelCase word boundaries, while URL Slug Generator also strips accents and normalizes full titles into a single URL slug.",
      },
    ],
  },
];
