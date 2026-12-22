import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | OurStory",
  description: "How OurStory collects, uses, and protects your data.",
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            Last updated: December 2026
          </p>
        </div>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">1. Information We Collect</h2>
          <p>
            When you create an account or build a page on OurStory, we collect the information you
            provide, such as your name, email address, custom messages, uploaded photos/audio/video,
            and recipient responses recorded on links you share. We also receive an approximate
            country, city, and rounded location coordinate from the network provider when an account
            is created or a shared page is viewed. This is an IP-based estimate, not precise device
            GPS. We do not collect or infer age group information.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">2. How We Use Your Data</h2>
          <p>
            We use your information solely to generate and host your shared pages, deliver payment
            confirmations and response notifications, prevent abuse, improve platform reliability,
            and review aggregate signup and page-view geography. Location is stored at coarse
            precision for aggregate analytics; raw IP addresses are not stored in response records.
            We do not sell your personal information to third parties.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">3. Payments &amp; Storage</h2>
          <p>
            Payments are processed securely through Razorpay. OurStory does not store card or UPI
            credentials. Uploaded media is stored via encrypted cloud storage solely to display your
            created pages.
          </p>
        </section>

        <section className="space-y-2.5 text-sm sm:text-base leading-relaxed text-slate-700">
          <h2 className="text-lg font-semibold text-slate-900">4. Deletion &amp; Contact</h2>
          <p>
            You can delete your saved pages anytime from your dashboard. For account or data removal
            requests, email{" "}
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

