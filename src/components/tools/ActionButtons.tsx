"use client";

import React, { useRef, useState } from "react";
import {
  Check,
  ClipboardPaste,
  Copy,
  Download,
  RotateCcw,
  Sparkles,
  Upload,
} from "lucide-react";

export function CopyButton({
  text,
  label = "Copy Output",
  disabled = false,
  onCopied,
}: {
  text: string;
  label?: string;
  disabled?: boolean;
  onCopied?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onCopied?.();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      onCopied?.();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !text}
      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function DownloadButton({
  content,
  filename,
  disabled = false,
  onDownloaded,
}: {
  content: string;
  filename: string;
  disabled?: boolean;
  onDownloaded?: () => void;
}) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    if (!content) return;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    onDownloaded?.();
    setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={disabled || !content}
      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {downloaded ? (
        <>
          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>Downloaded</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download .txt</span>
        </>
      )}
    </button>
  );
}

export function UploadButton({
  onFileText,
  onError,
}: {
  onFileText: (text: string) => void;
  onError?: (msg: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      onError?.("File is too large. Please upload a text file under 5 MB.");
      e.target.value = "";
      return;
    }
    try {
      const text = await file.text();
      onFileText(text);
    } catch {
      onError?.("Could not read the selected file.");
    }
    e.target.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".txt,.md,.csv,.html,.htm,.log,.json,text/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload text file"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <Upload className="h-4 w-4" aria-hidden="true" />
        <span>Upload .txt</span>
      </button>
    </>
  );
}

export function PasteButton({
  onPaste,
  onError,
}: {
  onPaste: (text: string) => void;
  onError?: (msg: string) => void;
}) {
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onPaste(text);
    } catch {
      onError?.("Clipboard access was denied. Use Ctrl+V / Cmd+V inside the editor.");
    }
  };

  return (
    <button
      type="button"
      onClick={handlePaste}
      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      <ClipboardPaste className="h-4 w-4" aria-hidden="true" />
      <span>Paste</span>
    </button>
  );
}

export function SampleButton({ onSample }: { onSample: () => void }) {
  return (
    <button
      type="button"
      onClick={onSample}
      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
      <span>Sample Text</span>
    </button>
  );
}

export function ResetButton({
  onReset,
  disabled = false,
}: {
  onReset: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onReset}
      disabled={disabled}
      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-rose-950/50 dark:hover:text-rose-300"
    >
      <RotateCcw className="h-4 w-4" aria-hidden="true" />
      <span>Clear</span>
    </button>
  );
}
