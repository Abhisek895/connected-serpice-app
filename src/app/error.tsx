"use client";

import Link from "next/link";
import { RefreshCw, ArrowLeft } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[100dvh] bg-[#faf8f6] flex flex-col items-center justify-center px-5 py-12 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-600 mb-2">
        Something went wrong
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
        We hit an unexpected error
      </h1>
      <p className="text-sm text-slate-600 max-w-sm leading-relaxed mb-7">
        Please try refreshing this page. If the issue keeps happening, head back home and try again.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 transition"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

