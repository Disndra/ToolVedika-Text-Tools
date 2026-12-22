import type { ToolDefinition } from "./types";

export const MANIPULATION_TOOLS: ToolDefinition[] = [
  {
    id: "find-and-replace",
    name: "Find and Replace",
    slug: "find-and-replace",
    category: "manipulation",
    icon: "Replace",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Search and replace words or patterns across text with case, whole-word, and regex support.",
    detailedDescription:
      "Replace all occurrences of a word, phrase, or regular expression pattern in your text. Displays live match counts and validates regex syntax safely.",
    sampleText:
      "ToolVedika is fast. ToolVedika is free. Try ToolVedika today for all your text needs!",
    keywords: ["find and replace", "search and replace", "regex replace"],
    seo: {
      title: "Find and Replace Text Online — Supports Regex & Whole Word",
      description:
        "Find and replace text online with case-sensitive, whole-word, and regular expression support.",
    },
    howToUse: [
      "Paste your source text.",
      "Enter the text or pattern to find and the replacement string.",
      "Toggle Case Sensitive, Whole Word, or Regular Expression as needed.",
    ],
    features: [
      "Live match count indicator",
      "Supports plain text, whole-word matching, and RegExp with capture groups ($1, $2)",
    ],
    useCases: [
      "Updating brand names, URLs, or variable names across documents",
      "Batch-cleaning formatted data with regex patterns",
    ],
    relatedSlugs: ["remove-extra-spaces", "text-splitter", "text-compare"],
    faqs: [
      {
        question: "Does Find and Replace support regular expressions?",
        answer: "Yes, enable the 'Use Regex' toggle to match patterns and use capture groups like $1.",
      },
    ],
  },
  {
    id: "reverse-text",
    name: "Reverse Text",
    slug: "reverse-text",
    category: "manipulation",
    icon: "FlipHorizontal",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Reverse characters in your text or per line while keeping emojis and Unicode intact.",
    detailedDescription:
      "Flip text backwards character by character using grapheme-cluster awareness so emojis and combined Unicode characters do not break.",
    sampleText: "Hello ToolVedika! 🚀",
    keywords: ["reverse text", "backwards text", "flip text"],
    seo: {
      title: "Reverse Text — Flip Text Backwards (Emoji & Unicode Safe)",
      description:
        "Reverse text character by character or line by line without breaking emojis or Unicode characters.",
    },
    howToUse: [
      "Type or paste your text.",
      "Optionally toggle 'Reverse each line separately'.",
      "Copy the reversed output.",
    ],
    features: [
      "Grapheme-safe reversal preserves emojis and accented characters",
      "Option to reverse whole text or each line individually",
    ],
    useCases: [
      "Checking palindromes and word puzzles",
      "Creating mirror-style text effects",
    ],
    relatedSlugs: ["reverse-words", "reverse-lines", "alternating-case-converter"],
    faqs: [
      {
        question: "Will emojis get corrupted when reversing?",
        answer: "No, we split by grapheme clusters so multi-codepoint emojis stay intact.",
      },
    ],
  },
  {
    id: "reverse-words",
    name: "Reverse Words",
    slug: "reverse-words",
    category: "manipulation",
    icon: "ArrowLeftRight",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Reverse the order of words in a sentence or on each line.",
    detailedDescription:
      "Flip word order from end to beginning without reversing the letters inside each word.",
    sampleText: "One two three four five\nQuick brown fox jumps",
    keywords: ["reverse words", "flip word order", "reverse sentence words"],
    seo: {
      title: "Reverse Words — Flip Word Order in Sentences Online",
      description:
        "Reverse the order of words in your text or per line while keeping each word's spelling intact.",
    },
    howToUse: [
      "Paste your sentences or lines.",
      "Choose whether to reverse words per line or across the entire text.",
    ],
    features: [
      "Per-line or whole-document word reversal",
      "Preserves individual word spelling",
    ],
    useCases: [
      "Flipping 'First Last' names or word sequences",
      "Language exercises and puzzle creation",
    ],
    relatedSlugs: ["reverse-text", "reverse-lines", "alphabetical-text-sorter"],
    faqs: [
      {
        question: "Does Reverse Words change the letters inside words?",
        answer: "No, only the order of words is reversed.",
      },
    ],
  },
  {
    id: "reverse-lines",
    name: "Reverse Lines",
    slug: "reverse-lines",
    category: "manipulation",
    icon: "ArrowDownUp",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Invert the order of lines from bottom to top in one click.",
    detailedDescription:
      "Reverse a list or log file so the last line becomes the first line and the first becomes the last.",
    sampleText: "Line 1: Oldest entry\nLine 2: Middle entry\nLine 3: Latest entry",
    keywords: ["reverse lines", "invert list order", "flip lines"],
    seo: {
      title: "Reverse Lines — Flip Line Order Bottom to Top",
      description:
        "Reverse the order of lines in any list, log, or text block instantly in your browser.",
    },
    howToUse: [
      "Paste your multi-line text or upload a .txt file.",
      "Copy the reversed lines immediately.",
    ],
    features: [
      "Instant bottom-to-top line inversion",
      "Handles large lists cleanly",
    ],
    useCases: [
      "Flipping chronological logs to newest-first order",
      "Reversing ranked or numbered lists",
    ],
    relatedSlugs: ["alphabetical-text-sorter", "random-line-shuffler", "reverse-words"],
    faqs: [
      {
        question: "Does it modify the contents of each line?",
        answer: "No, each line stays identical; only their vertical order is inverted.",
      },
    ],
  },
  {
    id: "alphabetical-text-sorter",
    name: "Alphabetical Text Sorter",
    slug: "alphabetical-text-sorter",
    category: "manipulation",
    icon: "ArrowDownAZ",
    uiMode: "transform",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Sort lines A–Z or Z–A with natural number sorting and optional deduplication.",
    detailedDescription:
      "Organize lists alphabetically in ascending (A–Z) or descending (Z–A) order using locale-aware natural sorting (so Item 2 comes before Item 10).",
    sampleText: "Banana\nItem 10\nApple\nItem 2\nCherry\napple",
    keywords: ["alphabetical sorter", "sort lines a to z", "natural sort text"],
    seo: {
      title: "Alphabetical Text Sorter — Sort Lines A–Z or Z–A",
      description:
        "Sort lines alphabetically (A–Z or Z–A) with natural numeric sorting, case sensitivity, and optional duplicate removal.",
    },
    howToUse: [
      "Paste your list (one item per line).",
      "Choose A–Z or Z–A, natural numeric sorting, and optional deduplication.",
    ],
    features: [
      "Natural numeric sorting (Item 2 before Item 10)",
      "Locale-aware Unicode collation",
      "Optional duplicate removal while sorting",
    ],
    useCases: [
      "Sorting bibliographies, glossary terms, and contact lists",
      "Organizing CSS properties, imports, or config keys",
    ],
    relatedSlugs: ["remove-duplicate-lines", "random-line-shuffler", "reverse-lines"],
    faqs: [
      {
        question: "What is natural sorting?",
        answer:
          "Natural sorting orders numbers by their numeric value rather than digit-by-digit, so 'Item 2' comes before 'Item 10'.",
      },
    ],
  },
  {
    id: "random-line-shuffler",
    name: "Random Line Shuffler",
    slug: "random-line-shuffler",
    category: "manipulation",
    icon: "Shuffle",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Randomize the order of lines in any list using Fisher-Yates shuffling.",
    detailedDescription:
      "Shuffle names, quiz questions, flashcards, or playlist items into a fair random order with a re-shuffle button.",
    sampleText: "Alice\nBob\nCharlie\nDiana\nEthan\nFiona",
    keywords: ["random line shuffler", "shuffle list", "randomize lines"],
    seo: {
      title: "Random Line Shuffler — Shuffle List Items Randomly",
      description:
        "Randomize the order of lines in any list using unbiased Fisher-Yates shuffling.",
    },
    howToUse: [
      "Paste your list items (one per line).",
      "Click 'Shuffle Again' whenever you want a fresh random order.",
    ],
    features: [
      "Unbiased Fisher-Yates shuffle algorithm",
      "Option to ignore empty lines",
    ],
    useCases: [
      "Randomizing giveaway entries or team pairings",
      "Shuffling study flashcards or quiz questions",
    ],
    relatedSlugs: ["alphabetical-text-sorter", "reverse-lines", "random-word-generator"],
    faqs: [
      {
        question: "How does the shuffling algorithm work?",
        answer: "It uses the Fisher-Yates shuffle so every permutation has an equal probability.",
      },
    ],
  },
  {
    id: "text-repeater",
    name: "Text Repeater",
    slug: "text-repeater",
    category: "manipulation",
    icon: "Repeat",
    uiMode: "transform",
    supportsFileUpload: false,
    supportsDownload: true,
    shortDescription:
      "Repeat any word, phrase, or line up to 10,000 times with custom separators.",
    detailedDescription:
      "Generate repeated copies of text separated by a newline, space, comma, or custom delimiter—useful for test data and formatting.",
    sampleText: "ToolVedika",
    keywords: ["text repeater", "repeat text online", "duplicate text"],
    seo: {
      title: "Text Repeater — Repeat Words or Lines Custom Times",
      description:
        "Repeat any text or line up to 10,000 times with newline, space, comma, or custom separators.",
    },
    howToUse: [
      "Enter the text you want to repeat.",
      "Set the repeat count and separator.",
      "Copy or download the generated output.",
    ],
    features: [
      "Supports 1 to 10,000 repetitions",
      "Preset or custom separators (newline, space, comma, none)",
    ],
    useCases: [
      "Creating placeholder or stress-test strings for UI testing",
      "Generating repeated template lines",
    ],
    relatedSlugs: ["lorem-ipsum-generator", "text-joiner", "add-prefix-and-suffix"],
    faqs: [
      {
        question: "Is there a limit to how many times I can repeat text?",
        answer: "We cap repetitions at 10,000 to keep your browser fast and responsive.",
      },
    ],
  },
  {
    id: "text-splitter",
    name: "Text Splitter",
    slug: "text-splitter",
    category: "manipulation",
    icon: "Split",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Split text into separate lines by a delimiter or fixed character length.",
    detailedDescription:
      "Break comma-separated values, tags, or long strings onto individual lines either by a custom delimiter or fixed chunk size.",
    sampleText: "react, nextjs, typescript, tailwind, cloudflare",
    keywords: ["text splitter", "split string by delimiter", "split by length"],
    seo: {
      title: "Text Splitter — Split Text by Delimiter or Length",
      description:
        "Split text into lines by comma, semicolon, custom delimiter, or fixed character chunk length.",
    },
    howToUse: [
      "Paste the text to split.",
      "Choose 'By Delimiter' (e.g. comma) or 'By Character Length'.",
    ],
    features: [
      "Supports both delimiter splitting and fixed-length chunking",
      "Grapheme-safe chunking for Unicode text",
    ],
    useCases: [
      "Turning comma-separated tags into a vertical list",
      "Splitting long tokens into fixed-width blocks",
    ],
    relatedSlugs: ["text-joiner", "remove-line-breaks", "add-prefix-and-suffix"],
    faqs: [
      {
        question: "What happens if I leave the delimiter empty?",
        answer: "Leaving the delimiter empty splits the text into one character (grapheme) per line.",
      },
    ],
  },
  {
    id: "text-joiner",
    name: "Text Joiner",
    slug: "text-joiner",
    category: "manipulation",
    icon: "Merge",
    uiMode: "transform",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Combine multiple lines into a single line using commas, spaces, pipes, or custom delimiters.",
    detailedDescription:
      "Merge multi-line lists into a single delimited string—perfect for CSV rows, SQL lists, or inline tags.",
    sampleText: "React\nNext.js\nTypeScript\nTailwind CSS",
    keywords: ["text joiner", "join lines", "lines to comma separated"],
    seo: {
      title: "Text Joiner — Merge Lines with Custom Delimiter",
      description:
        "Join multiple lines into one line with commas, spaces, pipes, or any custom separator.",
    },
    howToUse: [
      "Paste your multi-line list.",
      "Specify the separator (default ', ') and whether to skip blank lines.",
    ],
    features: [
      "Custom separator string",
      "Automatically trims lines and optionally skips empty lines",
    ],
    useCases: [
      "Converting a vertical list into a comma-separated string",
      "Building inline tag lists or pipe-delimited values",
    ],
    relatedSlugs: ["text-splitter", "add-prefix-and-suffix", "remove-line-breaks"],
    faqs: [
      {
        question: "Can I join lines without any separator?",
        answer: "Yes, clear the separator field to concatenate all lines directly.",
      },
    ],
  },
  {
    id: "text-compare",
    name: "Text Comparison and Diff Checker",
    slug: "text-compare",
    category: "manipulation",
    icon: "GitCompare",
    uiMode: "compare",
    isPopular: true,
    supportsFileUpload: false,
    supportsDownload: false,
    shortDescription:
      "Compare two blocks of text side by side and highlight additions and deletions.",
    detailedDescription:
      "Spot every difference between an original text and a revised version by line, word, or character—100% locally in your browser.",
    sampleText:
      "ToolVedika makes text editing simple.\nIt supports 50 online tools.\nAll processing happens in your browser.",
    keywords: ["text compare", "diff checker", "compare two texts", "text diff"],
    seo: {
      title: "Text Comparison & Diff Checker — Compare Text Online",
      description:
        "Compare two texts side by side and highlight line, word, or character differences instantly in your browser.",
    },
    howToUse: [
      "Paste the original text on the left and the modified text on the right.",
      "Switch between Line, Word, and Character diff modes.",
      "Review highlighted additions (green) and removals (red).",
    ],
    features: [
      "Line-level, word-level, and character-level diffing",
      "Summary counts of added, removed, and unchanged segments",
    ],
    useCases: [
      "Reviewing document revisions and contract edits",
      "Comparing configuration files or API outputs",
    ],
    relatedSlugs: ["find-and-replace", "remove-duplicate-lines", "word-counter"],
    faqs: [
      {
        question: "Is my compared text uploaded anywhere?",
        answer: "No, all diffing is computed locally in your browser.",
      },
    ],
  },
];
