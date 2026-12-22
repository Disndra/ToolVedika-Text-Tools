import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
        404
      </span>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
        The text tool or page you requested could not be found. Explore all 50
        free text utilities on the homepage.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Text Tools</span>
      </Link>
    </div>
  );
}
