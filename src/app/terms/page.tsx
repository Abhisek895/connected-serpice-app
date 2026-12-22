import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | OurStory",
  description: "Terms and conditions for using OurStory.",
};

export default function TermsPage() {
  return (
    <div className="min-h-[100dvh] bg-[#faf8f6] text-slate-800">
      <header className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between border-b border-slate-200/70">
        <Link href="/" className="flex items-center gap-2 text-rose-600 font-pacifico text-xl">
          <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
          OurStory
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          Home
        </Link>
      </header>

      <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Last updated: December 2026
          </p>
        </div>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">1. Acceptable Use</h2>
          <p>
            You agree to use OurStory lawfully and respectfully. You are responsible for the text,
            photos, audio, and video content you upload and must hold the rights or permission to
            share that media.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">2. Digital Links &amp; Refunds</h2>
          <p>
            Pages created on OurStory are delivered instantly as digital links. Because digital
            products are fulfilled immediately upon payment, purchases are generally non-refundable
            unless there is a verified technical failure delivering your link.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">3. Link Availability</h2>
          <p>
            Unless you are on an active no-expiry plan, shared links remain active for the duration
            shown at checkout. We reserve the right to remove content that violates these terms.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">4. Contact</h2>
          <p>
            Questions about these terms? Reach us at{" "}
            <a href="mailto:support@ourstories.shop" className="text-rose-600 underline underline-offset-2">
              support@ourstories.shop
            </a>
            .
          </p>
        </section>
      </main>
    </div>
  );
}

