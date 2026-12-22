import Link from "next/link";
import { Heart, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] bg-[#faf8f6] flex flex-col items-center justify-center px-5 py-12 text-center">
      <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200/80 flex items-center justify-center mb-5">
        <Heart className="w-5 h-5 text-rose-500" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-600 mb-2">
        404
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
        Page not found
      </h1>
      <p className="text-sm text-slate-600 max-w-sm leading-relaxed mb-7">
        The link you opened may have expired, been removed, or the address might have a typo.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-full bg-white border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
        >
          Open Dashboard
        </Link>
      </div>
    </div>
  );
}

