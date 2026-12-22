import type { ToolDefinition } from "./types";

export const GENERATOR_TOOLS: ToolDefinition[] = [
  {
    id: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    slug: "lorem-ipsum-generator",
    category: "generators",
    icon: "BookOpen",
    uiMode: "generator",
    isPopular: true,
    supportsFileUpload: false,
    supportsDownload: true,
    shortDescription:
      "Generate placeholder Lorem Ipsum paragraphs, sentences, or words for designs.",
    detailedDescription:
      "Quickly create clean Lorem Ipsum placeholder copy by paragraphs, sentences, or words for wireframes, mockups, and typography testing.",
    sampleText: "",
    keywords: ["lorem ipsum generator", "placeholder text", "dummy text"],
    seo: {
      title: "Lorem Ipsum Generator — Free Placeholder Text Generator",
      description:
        "Generate custom Lorem Ipsum paragraphs, sentences, or words instantly for UI mockups and layouts.",
    },
    howToUse: [
      "Choose Paragraphs, Sentences, or Words.",
      "Select the desired count and click Generate.",
      "Copy or download the placeholder text.",
    ],
    features: [
      "Generate by paragraphs, sentences, or words",
      "Option to start with classic 'Lorem ipsum dolor sit amet...'",
    ],
    useCases: [
      "Populating Figma/UI mockups and web templates",
      "Testing font pairings and responsive line lengths",
    ],
    relatedSlugs: ["random-word-generator", "random-sentence-generator", "word-counter"],
    faqs: [
      {
        question: "How many paragraphs can I generate at once?",
        answer: "You can generate up to 100 paragraphs, sentences, or words per click.",
      },
    ],
  },
  {
    id: "random-word-generator",
    name: "Random Word Generator",
    slug: "random-word-generator",
    category: "generators",
    icon: "Dices",
    uiMode: "generator",
    supportsFileUpload: false,
    supportsDownload: true,
    shortDescription:
      "Generate lists of random English words for brainstorming, naming, and testing.",
    detailedDescription:
      "Create randomized word lists with custom word counts, separators, and optional capitalization.",
    sampleText: "",
    keywords: ["random word generator", "word generator", "brainstorming words"],
    seo: {
      title: "Random Word Generator — Generate Random Words Online",
      description:
        "Generate random words with customizable count, separator, and capitalization options.",
    },
    howToUse: [
      "Set how many random words you want.",
      "Choose a separator (space, newline, or comma) and click Generate.",
    ],
    features: [
      "Up to 500 words per generation",
      "Optional title-case capitalization and custom separators",
    ],
    useCases: [
      "Creative writing prompts and naming brainstorming",
      "Generating sample test data",
    ],
    relatedSlugs: ["random-sentence-generator", "lorem-ipsum-generator", "random-line-shuffler"],
    faqs: [
      {
        question: "Can I generate one word per line?",
        answer: "Yes, select 'Newline' as the separator.",
      },
    ],
  },
  {
    id: "random-sentence-generator",
    name: "Random Sentence Generator",
    slug: "random-sentence-generator",
    category: "generators",
    icon: "MessageSquare",
    uiMode: "generator",
    supportsFileUpload: false,
    supportsDownload: true,
    shortDescription:
      "Generate readable random English sentences for layouts, demos, and writing practice.",
    detailedDescription:
      "Produce grammatically structured random sentences in one click for UI demos, typing practice, and creative prompts.",
    sampleText: "",
    keywords: ["random sentence generator", "sentence generator", "sample sentences"],
    seo: {
      title: "Random Sentence Generator — Sample Sentences Online",
      description:
        "Generate readable random sentences for UI previews, writing prompts, and typing practice.",
    },
    howToUse: [
      "Choose how many sentences to generate (1–50).",
      "Click Generate and copy the output.",
    ],
    features: [
      "Grammatically structured sample sentences",
      "One-click regeneration",
    ],
    useCases: [
      "Testing chat UIs, comment threads, and card layouts",
      "Warm-up writing or typing practice",
    ],
    relatedSlugs: ["random-word-generator", "lorem-ipsum-generator", "sentence-counter"],
    faqs: [
      {
        question: "Are the generated sentences readable English?",
        answer: "Yes, unlike Lorem Ipsum, they use readable English subjects, verbs, and objects.",
      },
    ],
  },
  {
    id: "url-slug-generator",
    name: "URL Slug Generator",
    slug: "url-slug-generator",
    category: "generators",
    icon: "Globe",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: false,
    supportsDownload: false,
    shortDescription:
      "Convert titles and headings into clean, SEO-friendly URL slugs.",
    detailedDescription:
      "Transform article titles, product names, and headings into clean URL slugs by removing accents, punctuation, and extra spaces.",
    sampleText: "10 Proven Ways to Improve Your Website's SEO in 2026!",
    keywords: ["url slug generator", "slugify", "seo url generator"],
    seo: {
      title: "URL Slug Generator — Create Clean SEO-Friendly Slugs",
      description:
        "Convert titles and phrases into clean, lowercase, SEO-friendly URL slugs instantly.",
    },
    howToUse: [
      "Enter your page title or product name.",
      "Choose hyphen (-) or underscore (_) separator and optional max length.",
      "Copy the generated slug.",
    ],
    features: [
      "Normalizes accented characters (e.g. é → e)",
      "Supports custom max length without trailing separators",
    ],
    useCases: [
      "Creating blog post permalinks and e-commerce product URLs",
      "Generating clean file or folder names",
    ],
    relatedSlugs: ["kebab-case-converter", "lowercase-converter", "character-counter"],
    faqs: [
      {
        question: "Are hyphens or underscores better for SEO URLs?",
        answer: "Hyphens (-) are recommended by search engines as word separators in URLs.",
      },
    ],
  },
  {
    id: "markdown-to-html",
    name: "Markdown to HTML",
    slug: "markdown-to-html",
    category: "generators",
    icon: "FileCode2",
    uiMode: "markdown",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Convert Markdown to sanitized HTML with a live side-by-side preview.",
    detailedDescription:
      "Write or paste GitHub-Flavored Markdown and get clean, DOMPurify-sanitized HTML markup along with a live rendered preview.",
    sampleText:
      "# ToolVedika Text Tools\n\nWrite **bold**, *italic*, or `inline code` effortlessly.\n\n- Fast browser processing\n- Sanitized HTML output\n- [Visit ToolVedika](https://toolvedika.com)",
    keywords: ["markdown to html", "md to html", "markdown preview"],
    seo: {
      title: "Markdown to HTML Converter — Live Sanitized Preview",
      description:
        "Convert GitHub-Flavored Markdown to clean, sanitized HTML with a live rendered preview in your browser.",
    },
    howToUse: [
      "Write or paste Markdown in the left editor.",
      "Switch between the HTML source tab and the Live Preview tab.",
      "Copy or download the sanitized HTML.",
    ],
    features: [
      "GitHub-Flavored Markdown (tables, task lists, code blocks)",
      "Sanitized with DOMPurify to block unsafe scripts",
    ],
    useCases: [
      "Drafting blog posts and documentation for CMS platforms",
      "Previewing README.md files before committing",
    ],
    relatedSlugs: ["html-to-markdown", "remove-html-tags", "word-counter"],
    faqs: [
      {
        question: "Is the generated HTML safe from XSS scripts?",
        answer:
          "Yes. All generated HTML is sanitized with DOMPurify before rendering the preview or offering it for copy.",
      },
    ],
  },
  {
    id: "html-to-markdown",
    name: "HTML to Markdown",
    slug: "html-to-markdown",
    category: "generators",
    icon: "FileType",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Convert HTML snippets and articles into clean, readable Markdown.",
    detailedDescription:
      "Transform HTML headings, paragraphs, links, lists, and code blocks into clean ATX-style Markdown.",
    sampleText:
      "<h1>Getting Started</h1>\n<p>Use <strong>ToolVedika</strong> to convert <em>HTML</em> to clean Markdown.</p>\n<ul>\n  <li>Fast</li>\n  <li>Private</li>\n</ul>",
    keywords: ["html to markdown", "convert html to md", "turndown"],
    seo: {
      title: "HTML to Markdown Converter — Clean Markdown Output",
      description:
        "Convert HTML markup into clean, readable Markdown (headings, lists, links, code blocks) locally in your browser.",
    },
    howToUse: [
      "Paste your HTML markup in the input box.",
      "Copy or download the generated Markdown.",
    ],
    features: [
      "ATX headings (#, ##) and fenced code blocks",
      "Automatically strips script and style tags",
    ],
    useCases: [
      "Migrating legacy HTML articles into Markdown/MDX",
      "Converting rich-text emails into README documentation",
    ],
    relatedSlugs: ["markdown-to-html", "remove-html-tags", "remove-extra-spaces"],
    faqs: [
      {
        question: "Are script and style tags included in the Markdown?",
        answer: "No, script and style tags are automatically stripped during conversion.",
      },
    ],
  },
  {
    id: "text-to-binary",
    name: "Text to Binary",
    slug: "text-to-binary",
    category: "generators",
    icon: "Binary",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Encode plain text, emojis, and Unicode into 8-bit UTF-8 binary code.",
    detailedDescription:
      "Convert any ASCII or Unicode text (including Hindi, Telugu, and emojis) into 8-bit binary bytes.",
    sampleText: "Hello!",
    keywords: ["text to binary", "ascii to binary", "utf8 binary encoder"],
    seo: {
      title: "Text to Binary Converter — UTF-8 8-Bit Binary Encoder",
      description:
        "Convert text, emojis, and Unicode strings into 8-bit binary code instantly in your browser.",
    },
    howToUse: [
      "Type or paste your text.",
      "Choose space-separated or compact binary output.",
    ],
    features: [
      "Full UTF-8 encoding (works with emojis and non-Latin scripts)",
      "Option for space-separated bytes or continuous stream",
    ],
    useCases: [
      "Learning binary and UTF-8 byte representation",
      "Encoding short messages for puzzles or demos",
    ],
    relatedSlugs: ["binary-to-text", "text-to-morse-code", "character-counter"],
    faqs: [
      {
        question: "Does it support emojis and non-English characters?",
        answer: "Yes, it uses UTF-8 encoding so multi-byte characters encode accurately.",
      },
    ],
  },
  {
    id: "binary-to-text",
    name: "Binary to Text",
    slug: "binary-to-text",
    category: "generators",
    icon: "Cpu",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Decode 8-bit binary sequences back into readable UTF-8 text.",
    detailedDescription:
      "Translate binary 0s and 1s (space-separated or continuous 8-bit groups) back into readable ASCII or UTF-8 text with clear validation errors.",
    sampleText: "01001000 01100101 01101100 01101100 01101111 00100001",
    keywords: ["binary to text", "binary decoder", "0101 to text"],
    seo: {
      title: "Binary to Text Converter — Decode 8-Bit Binary Online",
      description:
        "Decode 8-bit binary strings into readable ASCII and UTF-8 text with instant validation.",
    },
    howToUse: [
      "Paste 8-bit binary groups (e.g. 01001000 01101001).",
      "Read the decoded text immediately.",
    ],
    features: [
      "Supports space-separated or continuous 8-bit binary",
      "Validates invalid characters and malformed UTF-8 sequences",
    ],
    useCases: [
      "Decoding binary messages and computer science exercises",
      "Inspecting raw UTF-8 byte streams",
    ],
    relatedSlugs: ["text-to-binary", "morse-code-to-text"],
    faqs: [
      {
        question: "Do I need spaces between every 8 bits?",
        answer: "Spaces are recommended, though continuous multiples of 8 bits are also supported.",
      },
    ],
  },
  {
    id: "text-to-morse-code",
    name: "Text to Morse Code",
    slug: "text-to-morse-code",
    category: "generators",
    icon: "Radio",
    uiMode: "transform",
    supportsFileUpload: false,
    supportsDownload: true,
    shortDescription:
      "Convert letters, numbers, and punctuation into International Morse Code.",
    detailedDescription:
      "Translate English text and numbers into dots (.) and dashes (-) using International Morse Code standards, with / separating words.",
    sampleText: "SOS TOOLVEDIKA 2026",
    keywords: ["text to morse code", "morse code translator", "morse encoder"],
    seo: {
      title: "Text to Morse Code Translator — Encode Text to Morse",
      description:
        "Convert text, numbers, and punctuation into International Morse Code dots and dashes instantly.",
    },
    howToUse: [
      "Enter letters, numbers, or common punctuation.",
      "Copy the generated Morse code output.",
    ],
    features: [
      "Supports A–Z, 0–9, and standard punctuation",
      "Uses standard '/' word separators",
    ],
    useCases: [
      "Learning International Morse Code",
      "Creating puzzle clues and amateur radio practice",
    ],
    relatedSlugs: ["morse-code-to-text", "text-to-binary"],
    faqs: [
      {
        question: "How are words separated in the Morse output?",
        answer: "Letters are separated by single spaces and words are separated by ' / '.",
      },
    ],
  },
  {
    id: "morse-code-to-text",
    name: "Morse Code to Text",
    slug: "morse-code-to-text",
    category: "generators",
    icon: "Waves",
    uiMode: "transform",
    supportsFileUpload: false,
    supportsDownload: true,
    shortDescription:
      "Decode International Morse Code dots and dashes back into readable text.",
    detailedDescription:
      "Translate Morse code sequences (dots and dashes separated by spaces and slashes) back into plain text with helpful error feedback.",
    sampleText: "... --- ... / - --- --- .-.. ...- . -.. .. -.- .-",
    keywords: ["morse code to text", "morse decoder", "decode morse"],
    seo: {
      title: "Morse Code to Text Decoder — Translate Morse Online",
      description:
        "Decode International Morse Code dots (.) and dashes (-) back into plain text with validation.",
    },
    howToUse: [
      "Paste Morse code using '.' and '-' with spaces between letters and '/' between words.",
      "Read the decoded text immediately.",
    ],
    features: [
      "Supports '/' or triple-space word separators",
      "Highlights unrecognized Morse sequences clearly",
    ],
    useCases: [
      "Decoding Morse messages and escape-room puzzles",
      "Verifying Morse practice transmissions",
    ],
    relatedSlugs: ["text-to-morse-code", "binary-to-text"],
    faqs: [
      {
        question: "What format should I use for Morse input?",
        answer:
          "Use periods (.) for dots, hyphens (-) for dashes, a single space between letters, and '/' between words.",
      },
    ],
  },
];
