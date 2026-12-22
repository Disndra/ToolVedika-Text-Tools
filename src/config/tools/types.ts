export type ToolCategory =
  | "analysis"
  | "case-conversion"
  | "cleaning"
  | "manipulation"
  | "generators";

export type ToolUiMode =
  | "analysis"
  | "frequency"
  | "transform"
  | "compare"
  | "generator"
  | "markdown";

export type ToolIconName =
  | "FileText"
  | "Hash"
  | "AlignLeft"
  | "Pilcrow"
  | "ListOrdered"
  | "Clock"
  | "Mic"
  | "BarChart3"
  | "SearchCheck"
  | "Activity"
  | "CaseUpper"
  | "CaseLower"
  | "Heading"
  | "Type"
  | "CaseSensitive"
  | "Sparkles"
  | "ArrowUpDown"
  | "Code2"
  | "Minus"
  | "Link2"
  | "CopyMinus"
  | "Space"
  | "ListX"
  | "WrapText"
  | "ShieldAlert"
  | "Eraser"
  | "FileCode"
  | "Scissors"
  | "ListPlus"
  | "Quote"
  | "Replace"
  | "FlipHorizontal"
  | "ArrowLeftRight"
  | "ArrowDownUp"
  | "ArrowDownAZ"
  | "Shuffle"
  | "Repeat"
  | "Split"
  | "Merge"
  | "GitCompare"
  | "BookOpen"
  | "Dices"
  | "MessageSquare"
  | "Globe"
  | "FileCode2"
  | "FileType"
  | "Binary"
  | "Cpu"
  | "Radio"
  | "Waves";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  name: string;
  slug: string;
  category: ToolCategory;
  icon: ToolIconName;
  uiMode: ToolUiMode;
  isPopular?: boolean;
  supportsFileUpload?: boolean;
  supportsDownload?: boolean;
  shortDescription: string;
  detailedDescription: string;
  sampleText: string;
  keywords: string[];
  seo: {
    title: string;
    description: string;
  };
  howToUse: string[];
  features: string[];
  useCases: string[];
  relatedSlugs: string[];
  faqs: ToolFaq[];
}

export const CATEGORY_INFO: Record<
  ToolCategory,
  { id: ToolCategory; label: string; description: string }
> = {
  analysis: {
    id: "analysis",
    label: "Text Analysis",
    description:
      "Count words, characters, sentences, paragraphs, reading time, and keyword density.",
  },
  "case-conversion": {
    id: "case-conversion",
    label: "Text Case Conversion",
    description:
      "Convert text between uppercase, lowercase, title case, camelCase, snake_case, and more.",
  },
  cleaning: {
    id: "cleaning",
    label: "Text Cleaning & Formatting",
    description:
      "Remove duplicate lines, extra spaces, HTML tags, line breaks, and add prefixes or line numbers.",
  },
  manipulation: {
    id: "manipulation",
    label: "Text Manipulation",
    description:
      "Find and replace, reverse, sort, shuffle, repeat, split, join, and compare text.",
  },
  generators: {
    id: "generators",
    label: "Text Generators & Converters",
    description:
      "Generate Lorem Ipsum, random words, URL slugs, and convert Markdown, HTML, Binary, and Morse.",
  },
};
