import type { ToolDefinition } from "./types";

export const ANALYSIS_TOOLS: ToolDefinition[] = [
  {
    id: "word-counter",
    name: "Word Counter",
    slug: "word-counter",
    category: "analysis",
    icon: "FileText",
    uiMode: "analysis",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Count words, characters, sentences, paragraphs, and reading time in real time.",
    detailedDescription:
      "Count words accurately across English, Hindi, Telugu, emojis, and technical copy. Updates live as you type or paste, with character, sentence, paragraph, and reading time metrics.",
    sampleText:
      "ToolVedika makes everyday writing and editing faster.\n\nWhether you are drafting an essay, checking a blog post, or preparing social media copy, accurate word counts help you hit your target length effortlessly.",
    keywords: ["word counter", "count words", "word count online", "essay word counter"],
    seo: {
      title: "Free Online Word Counter — Count Words & Characters Instantly",
      description:
        "Count words, characters, sentences, paragraphs, and reading time in real time. Supports Unicode, Hindi, Telugu, and emojis privately in your browser.",
    },
    howToUse: [
      "Type or paste your text into the editor, or upload a .txt file.",
      "View live word, character, sentence, paragraph, and line counts above and beside the editor.",
      "Copy your text or download the statistics summary as needed.",
    ],
    features: [
      "Real-time word and character counting without page reloads",
      "Unicode-aware word segmentation for English, Hindi, Telugu, and emojis",
      "Includes reading time, speaking time, and unique word count",
    ],
    useCases: [
      "Checking essay, thesis, and assignment word limits",
      "Tracking blog article length for SEO",
      "Verifying social media caption and ad copy limits",
    ],
    relatedSlugs: [
      "character-counter",
      "sentence-counter",
      "reading-time-calculator",
      "text-statistics-analyzer",
    ],
    faqs: [
      {
        question: "How are words counted in the Word Counter?",
        answer:
          "The tool uses Unicode-aware word segmentation (Intl.Segmenter when supported) so words in English, Telugu, Hindi, and other scripts are counted accurately without splitting combining marks.",
      },
      {
        question: "Is my text stored or sent to a server?",
        answer:
          "No. All counting runs locally in your browser. Your text never leaves your device.",
      },
    ],
  },
  {
    id: "character-counter",
    name: "Character Counter",
    slug: "character-counter",
    category: "analysis",
    icon: "Hash",
    uiMode: "analysis",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: false,
    shortDescription:
      "Count characters with and without spaces, plus UTF-8 byte size and emoji-safe graphemes.",
    detailedDescription:
      "Measure exact character counts with spaces, without spaces, and UTF-8 byte length. Uses grapheme cluster counting so emojis and Indic script conjuncts are counted as single characters.",
    sampleText:
      "Craft concise meta descriptions (150–160 characters) and social posts with exact character and byte counts! 🚀",
    keywords: ["character counter", "letter counter", "character count without spaces", "byte counter"],
    seo: {
      title: "Character Counter — With & Without Spaces + Byte Count",
      description:
        "Count characters with spaces, without spaces, and UTF-8 bytes online. Grapheme-safe for emojis, Telugu, Hindi, and SEO meta tags.",
    },
    howToUse: [
      "Enter or paste your text in the input area.",
      "Check both 'Characters' (with spaces) and 'No Spaces' metrics immediately.",
      "Use the UTF-8 byte count when working with database or API field limits.",
    ],
    features: [
      "Grapheme-cluster accurate counting for emojis and multilingual text",
      "Instant comparison of characters with spaces vs. without spaces",
      "Displays UTF-8 byte size alongside character totals",
    ],
    useCases: [
      "Writing SEO meta titles and meta descriptions within pixel/character limits",
      "Checking SMS, Twitter/X, and LinkedIn post lengths",
      "Validating database VARCHAR or API payload byte limits",
    ],
    relatedSlugs: [
      "word-counter",
      "line-counter",
      "text-statistics-analyzer",
      "url-slug-generator",
    ],
    faqs: [
      {
        question: "Why do emojis count as 1 character here?",
        answer:
          "We count user-perceived grapheme clusters rather than raw UTF-16 code units, so multi-byte emojis and accented characters count as one character.",
      },
      {
        question: "Does it show characters without spaces?",
        answer:
          "Yes, both total characters and characters excluding whitespace are displayed side by side.",
      },
    ],
  },
  {
    id: "sentence-counter",
    name: "Sentence Counter",
    slug: "sentence-counter",
    category: "analysis",
    icon: "AlignLeft",
    uiMode: "analysis",
    supportsFileUpload: true,
    supportsDownload: false,
    shortDescription:
      "Count sentences and measure average words per sentence for clearer writing.",
    detailedDescription:
      "Analyze how many sentences your text contains along with average sentence length in words. Helpful for improving readability and pacing.",
    sampleText:
      "Short sentences keep readers engaged. Longer sentences can add rhythm and detail when used thoughtfully. Mixing both creates clear, natural prose.",
    keywords: ["sentence counter", "count sentences", "average sentence length"],
    seo: {
      title: "Sentence Counter — Count Sentences & Average Sentence Length",
      description:
        "Count sentences and calculate average words per sentence instantly. Great for editing essays, speeches, and web copy.",
    },
    howToUse: [
      "Paste or type your passage into the editor.",
      "Read the total sentence count and average words per sentence in the statistics panel.",
    ],
    features: [
      "Supports periods, question marks, exclamation marks, and Indic danda (।)",
      "Calculates average sentence length automatically",
      "Works on large documents without lag",
    ],
    useCases: [
      "Improving article readability by spotting overly long sentences",
      "Checking academic or speech structure",
    ],
    relatedSlugs: [
      "paragraph-counter",
      "word-counter",
      "text-statistics-analyzer",
      "reading-time-calculator",
    ],
    faqs: [
      {
        question: "How does the Sentence Counter detect sentence boundaries?",
        answer:
          "It uses Intl.Segmenter sentence granularity when supported by your browser, with a punctuation-aware fallback for periods, exclamation marks, question marks, and danda punctuation.",
      },
    ],
  },
  {
    id: "paragraph-counter",
    name: "Paragraph Counter",
    slug: "paragraph-counter",
    category: "analysis",
    icon: "Pilcrow",
    uiMode: "analysis",
    supportsFileUpload: true,
    supportsDownload: false,
    shortDescription:
      "Count paragraphs separated by blank lines along with lines, words, and sentences.",
    detailedDescription:
      "Quickly count how many paragraphs appear in an article, essay, or script, while also viewing line and word totals.",
    sampleText:
      "First paragraph introduces the main idea clearly.\n\nSecond paragraph expands on supporting details and examples.\n\nThird paragraph wraps up with a concise conclusion.",
    keywords: ["paragraph counter", "count paragraphs", "text structure counter"],
    seo: {
      title: "Paragraph Counter — Count Paragraphs & Document Structure",
      description:
        "Count paragraphs, lines, sentences, and words in any document instantly in your browser.",
    },
    howToUse: [
      "Paste your formatted text into the editor.",
      "Paragraphs separated by blank lines are counted automatically.",
    ],
    features: [
      "Detects paragraphs across Windows (CRLF) and Unix (LF) line endings",
      "Displays non-empty lines and total lines alongside paragraphs",
    ],
    useCases: [
      "Checking essay and report formatting requirements",
      "Reviewing blog post scannability and section breaks",
    ],
    relatedSlugs: [
      "line-counter",
      "sentence-counter",
      "remove-empty-lines",
      "word-counter",
    ],
    faqs: [
      {
        question: "How are paragraphs defined?",
        answer:
          "Paragraphs are blocks of text separated by one or more blank lines.",
      },
    ],
  },
  {
    id: "line-counter",
    name: "Line Counter",
    slug: "line-counter",
    category: "analysis",
    icon: "ListOrdered",
    uiMode: "analysis",
    supportsFileUpload: true,
    supportsDownload: false,
    shortDescription:
      "Count total lines and non-empty lines in lists, logs, CSVs, and code snippets.",
    detailedDescription:
      "Instantly count total lines and non-blank lines in any text, list, or log file. Supports uploading .txt files directly.",
    sampleText:
      "apple\nbanana\n\ncherry\ndate\nelderberry",
    keywords: ["line counter", "count lines", "non empty lines counter"],
    seo: {
      title: "Line Counter — Count Total & Non-Empty Lines Online",
      description:
        "Count total lines and non-empty lines in text, lists, and logs instantly. Free browser-based line counter.",
    },
    howToUse: [
      "Paste your list or upload a text file.",
      "See both total lines and non-empty lines in the live stats bar.",
    ],
    features: [
      "Distinguishes total lines from non-empty lines",
      "Handles CRLF and LF line endings seamlessly",
    ],
    useCases: [
      "Counting items in a list or dataset",
      "Checking log file or CSV row counts",
    ],
    relatedSlugs: [
      "add-line-numbers",
      "remove-empty-lines",
      "remove-duplicate-lines",
      "paragraph-counter",
    ],
    faqs: [
      {
        question: "Does it count blank lines separately?",
        answer:
          "Yes, both total lines and non-empty lines are shown so you can see how many blank lines exist.",
      },
    ],
  },
  {
    id: "reading-time-calculator",
    name: "Reading Time Calculator",
    slug: "reading-time-calculator",
    category: "analysis",
    icon: "Clock",
    uiMode: "analysis",
    isPopular: true,
    supportsFileUpload: true,
    supportsDownload: false,
    shortDescription:
      "Estimate how long it takes to read your article or script at customizable WPM speeds.",
    detailedDescription:
      "Calculate estimated reading time for blog posts, newsletters, and scripts. Adjust reading speed (words per minute) for slow, average, or fast readers.",
    sampleText:
      "Estimated reading time helps readers decide whether to dive into an article right away or bookmark it for later. Most adults read silent prose at roughly 200 to 250 words per minute, though technical documentation takes a bit longer.",
    keywords: ["reading time calculator", "read time estimator", "wpm reading time"],
    seo: {
      title: "Reading Time Calculator — Estimate Article Read Time",
      description:
        "Calculate how many minutes it takes to read your text with customizable words-per-minute (WPM) speed.",
    },
    howToUse: [
      "Paste your article or draft into the editor.",
      "Adjust the reading speed (default 200 WPM) if needed.",
      "View the estimated reading time in minutes and seconds.",
    ],
    features: [
      "Customizable words-per-minute (WPM) slider/input",
      "Shows exact minutes and seconds plus word and sentence counts",
    ],
    useCases: [
      "Adding accurate 'X min read' labels to blog posts and newsletters",
      "Planning pacing for study materials",
    ],
    relatedSlugs: [
      "speaking-time-calculator",
      "word-counter",
      "text-statistics-analyzer",
    ],
    faqs: [
      {
        question: "What is the average reading speed?",
        answer:
          "Average silent reading speed for adults is around 200–230 words per minute, which is why 200 WPM is set as the default.",
      },
    ],
  },
  {
    id: "speaking-time-calculator",
    name: "Speaking Time Calculator",
    slug: "speaking-time-calculator",
    category: "analysis",
    icon: "Mic",
    uiMode: "analysis",
    supportsFileUpload: true,
    supportsDownload: false,
    shortDescription:
      "Calculate presentation, podcast, or video voiceover duration from your script.",
    detailedDescription:
      "Estimate how long it will take to speak a script out loud at slow, conversational, or fast presentation speeds.",
    sampleText:
      "Good morning everyone, and thank you for joining today's session. In the next few minutes, we will walk through three practical ways to simplify your daily writing workflow and save hours every week.",
    keywords: ["speaking time calculator", "speech length calculator", "voiceover time"],
    seo: {
      title: "Speaking Time Calculator — Speech & Script Duration Estimator",
      description:
        "Estimate how long a speech, presentation, or voiceover script will take to read aloud based on words per minute.",
    },
    howToUse: [
      "Paste your speech or video script.",
      "Select or adjust your speaking pace (default 130 WPM).",
      "Check the estimated speaking duration immediately.",
    ],
    features: [
      "Customizable speaking rate in words per minute",
      "Ideal for presentations, podcasts, and YouTube scripts",
    ],
    useCases: [
      "Timing keynote speeches and classroom presentations",
      "Sizing podcast and video voiceover scripts",
    ],
    relatedSlugs: [
      "reading-time-calculator",
      "word-counter",
      "sentence-counter",
    ],
    faqs: [
      {
        question: "What is a typical speaking speed?",
        answer:
          "Most clear presentations and voiceovers are delivered at 120 to 150 words per minute. We use 130 WPM as a balanced default.",
      },
    ],
  },
  {
    id: "word-frequency-counter",
    name: "Word Frequency Counter",
    slug: "word-frequency-counter",
    category: "analysis",
    icon: "BarChart3",
    uiMode: "frequency",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Find the most frequently used words in your text with counts and percentages.",
    detailedDescription:
      "Analyze word repetition and vocabulary distribution across any text. Filter out common stop words, toggle case sensitivity, and export results.",
    sampleText:
      "Clean text leads to clear writing. Clear writing helps readers understand complex ideas quickly. When ideas are clear, every reader benefits from the text.",
    keywords: ["word frequency counter", "word occurrence counter", "most common words"],
    seo: {
      title: "Word Frequency Counter — Count Word Occurrences & Percentages",
      description:
        "Analyze word frequency in your text with counts, percentages, stop-word filtering, and case sensitivity controls.",
    },
    howToUse: [
      "Paste your text into the editor.",
      "Toggle options like 'Ignore common stop words' or 'Case sensitive'.",
      "Inspect the sorted frequency table or copy/download the CSV summary.",
    ],
    features: [
      "Sorted frequency table with occurrence counts and percentage share",
      "Optional stop-word filter and minimum word length filter",
      "Supports multilingual Unicode words",
    ],
    useCases: [
      "Spotting overused words while editing essays or stories",
      "Analyzing transcripts, reviews, and survey responses",
    ],
    relatedSlugs: [
      "keyword-density-checker",
      "text-statistics-analyzer",
      "word-counter",
    ],
    faqs: [
      {
        question: "What are stop words?",
        answer:
          "Stop words are common connector words like 'the', 'and', 'is', and 'of' that you can optionally hide to focus on meaningful content words.",
      },
    ],
  },
  {
    id: "keyword-density-checker",
    name: "Keyword Density Checker",
    slug: "keyword-density-checker",
    category: "analysis",
    icon: "SearchCheck",
    uiMode: "frequency",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Check target keyword density and top 1-word, 2-word, and 3-word phrases for SEO.",
    detailedDescription:
      "Measure how often a specific keyword or phrase appears relative to total words, and discover top 1-gram, 2-gram, and 3-gram phrases in your copy.",
    sampleText:
      "Online text tools save time for writers and developers. Using free online text tools lets you count words, format text, and check keyword density without installing software.",
    keywords: ["keyword density checker", "seo keyword density", "phrase density"],
    seo: {
      title: "Keyword Density Checker — SEO Keyword & Phrase Analyzer",
      description:
        "Check target keyword density and top 1-word, 2-word, and 3-word phrases in your content for balanced on-page SEO.",
    },
    howToUse: [
      "Paste your article or landing page copy.",
      "Optionally enter a target keyword or phrase to measure its exact density.",
      "Switch between 1-word, 2-word, and 3-word phrase views.",
    ],
    features: [
      "Target keyword match count and percentage calculator",
      "1-gram, 2-gram, and 3-gram phrase density breakdown",
      "Stop-word filtering for cleaner SEO insights",
    ],
    useCases: [
      "Auditing blog posts to avoid keyword stuffing",
      "Checking target keyword coverage on landing pages",
    ],
    relatedSlugs: [
      "word-frequency-counter",
      "word-counter",
      "text-statistics-analyzer",
    ],
    faqs: [
      {
        question: "What is a healthy keyword density?",
        answer:
          "There is no strict rule, but natural writing typically keeps primary keyword density around 1%–2% without forcing repetition.",
      },
    ],
  },
  {
    id: "text-statistics-analyzer",
    name: "Text Statistics Analyzer",
    slug: "text-statistics-analyzer",
    category: "analysis",
    icon: "Activity",
    uiMode: "analysis",
    supportsFileUpload: true,
    supportsDownload: true,
    shortDescription:
      "Comprehensive dashboard of words, unique words, longest word, averages, bytes, and timings.",
    detailedDescription:
      "Get a complete statistical breakdown of any text in one place: words, unique words, average word length, average sentence length, longest word, characters, UTF-8 bytes, and reading/speaking times.",
    sampleText:
      "Good documentation balances clarity with precision. Short paragraphs, concrete examples, and consistent terminology make technical guides approachable for every reader.",
    keywords: ["text statistics", "text analyzer", "readability metrics", "unique words"],
    seo: {
      title: "Text Statistics Analyzer — Detailed Text Metrics & Averages",
      description:
        "Analyze words, unique words, longest word, average word and sentence length, UTF-8 bytes, and reading time in one view.",
    },
    howToUse: [
      "Paste or upload your text.",
      "Review all 12+ metrics in the statistics grid.",
      "Download a clean text report if needed.",
    ],
    features: [
      "12+ real-time metrics including unique words and longest word",
      "Average word length and average sentence length calculations",
      "Supports Unicode, emojis, Telugu, and Hindi",
    ],
    useCases: [
      "Evaluating writing complexity and vocabulary variety",
      "Inspecting text payloads before publishing or storing",
    ],
    relatedSlugs: [
      "word-counter",
      "word-frequency-counter",
      "sentence-counter",
      "reading-time-calculator",
    ],
    faqs: [
      {
        question: "How are unique words counted?",
        answer:
          "Words are normalized in a case-insensitive manner so 'Text' and 'text' count as one unique word.",
      },
    ],
  },
];
