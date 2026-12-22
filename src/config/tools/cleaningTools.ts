import type { ToolDefinition } from "./types";

export const CLEANING_TOOLS: ToolDefinition[] = [
  {
    id: "remove-duplicate-lines",
    name: "Remove Duplicate Lines",
    slug: "remove-duplicate-lines",
    category: "cleaning",
    icon: "CopyMinus",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Delete repeated lines from lists, logs, and CSVs while preserving order.",
    detailedDescription:
      "Clean up lists of emails, keywords, URLs, or log entries by removing duplicate lines in one click. Supports case-insensitive matching and line trimming.",
    sampleText:
      "apple\nbanana\napple\norange\nbanana\ngrape\norange",
    keywords: ["remove duplicate lines", "dedupe lines", "unique lines"],
    seo: {
      title: "Remove Duplicate Lines — Deduplicate Lists & Text Online",
      description:
        "Remove duplicate lines from any list or text file while preserving original order. Supports case-insensitive matching.",
    },
    howToUse: [
      "Paste your list or upload a .txt file.",
      "Choose whether comparison should be case-sensitive and whether to trim whitespace.",
      "Copy or download the deduplicated list.",
    ],
    features: [
      "Preserves first-seen order of unique lines",
      "Shows exact count of duplicate lines removed",
      "Optional case-insensitive and whitespace-trimmed matching",
    ],
    useCases: [
      "Deduplicating email lists, keywords, and URLs",
      "Cleaning exported spreadsheet columns or log files",
    ],
    relatedSlugs: ["remove-empty-lines", "alphabetical-text-sorter", "text-trimmer"],
    faqs: [
      {
        question: "Does it preserve the original order of lines?",
        answer: "Yes, the first occurrence of each line is kept in its original position.",
      },
    ],
  },
  {
    id: "remove-extra-spaces",
    name: "Remove Extra Spaces",
    slug: "remove-extra-spaces",
    category: "cleaning",
    icon: "Space",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Collapse multiple spaces and tabs into single spaces and trim messy lines.",
    detailedDescription:
      "Clean up double spaces, irregular tabs, non-breaking spaces, and excessive blank lines from copied PDFs, emails, and documents.",
    sampleText:
      "This   sentence   has    too   many    spaces.\n   And   leading   whitespace   too.   ",
    keywords: ["remove extra spaces", "collapse spaces", "clean whitespace"],
    seo: {
      title: "Remove Extra Spaces — Clean Double Spaces & Tabs Online",
      description:
        "Remove extra spaces, tabs, and trailing whitespace from text instantly. Perfect for cleaning text copied from PDFs.",
    },
    howToUse: [
      "Paste text with irregular spacing.",
      "Toggle options to trim line edges or collapse multiple blank lines.",
      "Copy the clean result.",
    ],
    features: [
      "Collapses multiple spaces, tabs, and non-breaking spaces",
      "Optional blank-line collapsing",
    ],
    useCases: [
      "Cleaning text copied from PDFs or web pages",
      "Normalizing spacing before publishing or importing",
    ],
    relatedSlugs: ["text-trimmer", "remove-empty-lines", "remove-line-breaks"],
    faqs: [
      {
        question: "Does it remove single spaces between words?",
        answer: "No, it collapses two or more consecutive spaces into a single space.",
      },
    ],
  },
  {
    id: "remove-empty-lines",
    name: "Remove Empty Lines",
    slug: "remove-empty-lines",
    category: "cleaning",
    icon: "ListX",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Strip blank and whitespace-only lines from any text or code snippet.",
    detailedDescription:
      "Remove all empty lines (including lines containing only spaces or tabs) to compact lists, logs, and code blocks.",
    sampleText: "First line\n\nSecond line\n   \nThird line\n\nFourth line",
    keywords: ["remove empty lines", "delete blank lines", "strip empty lines"],
    seo: {
      title: "Remove Empty Lines — Delete Blank Lines from Text",
      description:
        "Remove blank and whitespace-only lines from text, lists, and code snippets instantly.",
    },
    howToUse: [
      "Paste your text or upload a file.",
      "Blank lines are removed automatically with a count of lines stripped.",
    ],
    features: [
      "Optionally treats whitespace-only lines as empty",
      "Reports how many empty lines were removed",
    ],
    useCases: [
      "Compacting lists copied from spreadsheets or emails",
      "Cleaning up generated code or CSV files",
    ],
    relatedSlugs: ["remove-duplicate-lines", "remove-extra-spaces", "remove-line-breaks"],
    faqs: [
      {
        question: "Are lines with only spaces removed?",
        answer: "Yes, by default whitespace-only lines are treated as empty and removed.",
      },
    ],
  },
  {
    id: "remove-line-breaks",
    name: "Remove Line Breaks",
    slug: "remove-line-breaks",
    category: "cleaning",
    icon: "WrapText",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Join broken lines into clean continuous text, optionally preserving paragraphs.",
    detailedDescription:
      "Fix hard-wrapped text copied from PDFs or emails by removing unwanted line breaks while optionally keeping double-newline paragraph breaks.",
    sampleText:
      "This text was copied\nfrom a PDF file with\nunwanted line breaks.\n\nThis second paragraph\nshould stay separate.",
    keywords: ["remove line breaks", "unwrap text", "join lines", "pdf text cleaner"],
    seo: {
      title: "Remove Line Breaks — Unwrap PDF & Email Text Online",
      description:
        "Remove unwanted line breaks from copied PDF or email text while optionally preserving paragraph breaks.",
    },
    howToUse: [
      "Paste hard-wrapped text into the input editor.",
      "Enable 'Preserve paragraphs' if you want blank-line breaks kept intact.",
      "Copy the unwrapped text.",
    ],
    features: [
      "Option to preserve paragraph breaks",
      "Customizable replacement separator (space or empty)",
    ],
    useCases: [
      "Fixing awkward line wraps copied from PDF documents",
      "Preparing plain text for Word, Docs, or CMS editors",
    ],
    relatedSlugs: ["remove-extra-spaces", "remove-empty-lines", "text-joiner"],
    faqs: [
      {
        question: "Can I keep paragraph breaks while removing single line breaks?",
        answer: "Yes! Enable the 'Preserve paragraphs' option to keep blank-line paragraph separations.",
      },
    ],
  },
  {
    id: "remove-special-characters",
    name: "Remove Special Characters",
    slug: "remove-special-characters",
    category: "cleaning",
    icon: "ShieldAlert",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Strip punctuation and symbols while keeping letters, Unicode scripts, and optional numbers.",
    detailedDescription:
      "Remove unwanted symbols, punctuation, and special characters from text while safely preserving letters across Latin, Telugu, Hindi, and other Unicode scripts.",
    sampleText: "Hello, World! #2026 @ToolVedika — 100% clean & fast!! 🚀",
    keywords: ["remove special characters", "strip symbols", "remove punctuation"],
    seo: {
      title: "Remove Special Characters — Clean Symbols & Punctuation",
      description:
        "Strip special characters and punctuation from text while preserving letters, spaces, and optional numbers.",
    },
    howToUse: [
      "Paste your text.",
      "Configure whether to keep numbers, spaces, newlines, or specific characters.",
      "Copy the cleaned output.",
    ],
    features: [
      "Unicode-safe: preserves Telugu, Hindi, and accented letters",
      "Custom allow-list for characters you want to keep",
    ],
    useCases: [
      "Sanitizing identifiers, filenames, and dataset strings",
      "Removing messy punctuation before word analysis",
    ],
    relatedSlugs: ["remove-numbers-from-text", "remove-html-tags", "url-slug-generator"],
    faqs: [
      {
        question: "Will this strip Telugu or Hindi vowel signs?",
        answer: "No. Both Unicode letters (\\p{L}) and combining marks (\\p{M}) are preserved.",
      },
    ],
  },
  {
    id: "remove-numbers-from-text",
    name: "Remove Numbers from Text",
    slug: "remove-numbers-from-text",
    category: "cleaning",
    icon: "Eraser",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Strip all digits and numeric characters from your text cleanly.",
    detailedDescription:
      "Remove numbers (including Unicode digits) from lists, transcripts, or copied tables, with optional space collapsing.",
    sampleText: "1. First item (2026)\n2. Second item - $49.99\n3. Third item",
    keywords: ["remove numbers", "strip digits", "delete numbers from text"],
    seo: {
      title: "Remove Numbers from Text — Strip Digits Online",
      description:
        "Remove all numbers and digits from text, lists, and transcripts instantly in your browser.",
    },
    howToUse: [
      "Paste text containing unwanted numbers or numbering.",
      "Optionally keep 'Collapse extra spaces' enabled for tidy output.",
    ],
    features: [
      "Removes ASCII and Unicode numeric digits",
      "Optional extra-space cleanup after digit removal",
    ],
    useCases: [
      "Removing timestamps or line numbers from transcripts",
      "Cleaning product names or labels",
    ],
    relatedSlugs: ["remove-special-characters", "remove-extra-spaces", "add-line-numbers"],
    faqs: [
      {
        question: "Does it remove decimal points or currency symbols?",
        answer: "It removes numeric digits; combine with Remove Special Characters if you also want symbols stripped.",
      },
    ],
  },
  {
    id: "remove-html-tags",
    name: "Remove HTML Tags",
    slug: "remove-html-tags",
    category: "cleaning",
    icon: "FileCode",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Strip HTML markup and decode HTML entities into clean plain text.",
    detailedDescription:
      "Extract readable plain text from HTML snippets, web pages, or email templates by stripping tags and decoding entities like &amp; and &nbsp;.",
    sampleText:
      "<article>\n  <h1>ToolVedika &amp; Text Tools</h1>\n  <p>Clean <strong>HTML</strong> into <em>plain text</em> instantly.</p>\n</article>",
    keywords: ["remove html tags", "strip html", "html to plain text"],
    seo: {
      title: "Remove HTML Tags — Strip HTML Markup to Plain Text",
      description:
        "Strip HTML tags and decode HTML entities into clean plain text safely in your browser.",
    },
    howToUse: [
      "Paste your HTML snippet into the input area.",
      "Toggle 'Preserve line breaks' and 'Decode HTML entities' as needed.",
      "Copy the plain text output.",
    ],
    features: [
      "Safely parses and strips tags without executing scripts",
      "Converts block tags and <br> into natural line breaks",
    ],
    useCases: [
      "Extracting copy from HTML email templates or CMS exports",
      "Cleaning scraped markup for analysis",
    ],
    relatedSlugs: ["html-to-markdown", "markdown-to-html", "remove-extra-spaces"],
    faqs: [
      {
        question: "Does it execute scripts inside the pasted HTML?",
        answer: "Never. HTML is processed as text/inert DOM without executing any scripts.",
      },
    ],
  },
  {
    id: "text-trimmer",
    name: "Text Trimmer",
    slug: "text-trimmer",
    category: "cleaning",
    icon: "Scissors",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Trim leading and trailing spaces or tabs from every line or the whole text.",
    detailedDescription:
      "Quickly strip leading and trailing whitespace from each line, or only from the start and end of the entire text block.",
    sampleText: "   Line one with padding   \n\tLine two with tab\t\n   Line three   ",
    keywords: ["text trimmer", "trim whitespace", "trim lines"],
    seo: {
      title: "Text Trimmer — Trim Leading & Trailing Whitespace",
      description:
        "Trim leading and trailing spaces and tabs from every line or the outer edges of your text.",
    },
    howToUse: [
      "Paste your padded text.",
      "Select trim mode (Each line + edges, Each line only, or Outer edges only).",
    ],
    features: [
      "Three trim modes for flexible cleanup",
      "Preserves internal spacing between words",
    ],
    useCases: [
      "Cleaning indented lists or CSV values",
      "Preparing data before sorting or deduplicating",
    ],
    relatedSlugs: ["remove-extra-spaces", "remove-empty-lines", "remove-duplicate-lines"],
    faqs: [
      {
        question: "Does Text Trimmer remove spaces inside a sentence?",
        answer: "No, it only removes whitespace at the beginning and end of lines or text.",
      },
    ],
  },
  {
    id: "add-line-numbers",
    name: "Add Line Numbers",
    slug: "add-line-numbers",
    category: "cleaning",
    icon: "ListPlus",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Prepend sequential numbers to every line with custom start index and separator.",
    detailedDescription:
      "Add numbered prefixes (1., 01:, etc.) to each line of a list, code snippet, or document. Customize starting number, separator, zero-padding, and empty-line skipping.",
    sampleText: "Gather requirements\nDesign architecture\nImplement features\nRun verification",
    keywords: ["add line numbers", "number lines", "line numbering tool"],
    seo: {
      title: "Add Line Numbers — Number Lines in Text & Lists Online",
      description:
        "Add sequential line numbers to text with custom starting number, separator, and zero-padding options.",
    },
    howToUse: [
      "Paste your lines into the editor.",
      "Set the starting number, separator (e.g. '. ' or ': '), and padding option.",
      "Copy or download the numbered text.",
    ],
    features: [
      "Custom starting number and separator",
      "Optional zero-padding (01, 02, ...) and skip-empty-lines toggle",
    ],
    useCases: [
      "Numbering steps in documentation or checklists",
      "Adding reference line numbers to code or lyrics",
    ],
    relatedSlugs: ["add-prefix-and-suffix", "line-counter", "alphabetical-text-sorter"],
    faqs: [
      {
        question: "Can I start numbering from 0 or 100?",
        answer: "Yes, set any integer in the 'Start at' field.",
      },
    ],
  },
  {
    id: "add-prefix-and-suffix",
    name: "Add Prefix and Suffix",
    slug: "add-prefix-and-suffix",
    category: "cleaning",
    icon: "Quote",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Add custom text, quotes, or HTML tags before and after every line.",
    detailedDescription:
      "Wrap every line in your list with a custom prefix and/or suffix—ideal for building SQL IN clauses, HTML <li> items, JSON strings, or Markdown bullets.",
    sampleText: "alpha\nbeta\ngamma\ndelta",
    keywords: ["add prefix and suffix", "wrap lines", "prefix suffix tool"],
    seo: {
      title: "Add Prefix and Suffix to Each Line Online",
      description:
        "Prepend a prefix and append a suffix to every line of text. Great for SQL lists, HTML tags, quotes, and Markdown.",
    },
    howToUse: [
      "Paste your list of items (one per line).",
      "Enter the desired Prefix (e.g. '- ' or '\"') and Suffix (e.g. '\",').",
      "Copy the formatted output.",
    ],
    features: [
      "Independent prefix and suffix inputs",
      "Option to skip blank lines",
    ],
    useCases: [
      "Wrapping items in quotes and commas for SQL or JSON arrays",
      "Turning plain lists into HTML <li> elements or Markdown bullets",
    ],
    relatedSlugs: ["add-line-numbers", "text-joiner", "text-splitter"],
    faqs: [
      {
        question: "Can I use only a prefix or only a suffix?",
        answer: "Yes, leave either field empty if you only need one side.",
      },
    ],
  },
];
