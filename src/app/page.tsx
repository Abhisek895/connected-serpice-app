import Link from "next/link";
import { redirect } from "next/navigation";
import { Heart, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { demos } from "@/app/dashboard/demoConfig";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "OurStory | Interactive Romantic Proposals & Surprises",
  description:
    "Create an unforgettable interactive love proposal with music, photos, and custom messages. Ready to share on WhatsApp in 2 minutes.",
  openGraph: {
    title: "OurStory | Interactive Romantic Proposals & Surprises",
    description:
      "Turn your feelings into an interactive love proposal with music, photos, and magical effects.",
    siteName: "OurStory",
    type: "website",
    url: "https://www.ourstories.shop",
    images: [
      {
        url: "https://www.ourstories.shop/og-default.png",
        width: 1200,
        height: 630,
        alt: "OurStory — Romantic Proposal Builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OurStory | Interactive Romantic Proposals & Surprises",
    description:
      "Create an interactive proposal page with her favorite song and photos.",
    images: ["https://www.ourstories.shop/og-default.png"],
  },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const demo = typeof resolvedParams.demo === "string" ? resolvedParams.demo : undefined;

  if (demo) {
    let resolvedDemoId = demo.trim();

    const matchConfig = demos.find((d) => d.id === resolvedDemoId);
    if (!matchConfig) {
      const dbTheme = await prisma.theme.findFirst({
        where: { OR: [{ id: resolvedDemoId }, { name: resolvedDemoId }] },
      });
      if (dbTheme && demos.some((d) => d.id === dbTheme.name)) {
        resolvedDemoId = dbTheme.name;
      } else {
        resolvedDemoId = "surprise";
      }
    }

    const forwardParams = new URLSearchParams();
    for (const [key, val] of Object.entries(resolvedParams)) {
      if (key !== "demo" && typeof val === "string" && val.trim()) {
        forwardParams.set(key, val.trim());
      }
    }
    const queryString = forwardParams.toString() ? `?${forwardParams.toString()}` : "";

    if (resolvedDemoId === "durga-puja" || resolvedDemoId === "puja") {
      redirect(`/puja/builder${queryString}`);
    }
    redirect(`/gift/${resolvedDemoId}${queryString}`);
  }

  const themes = [
    { emoji: "💍", label: "Will You Be Mine?", color: "bg-rose-50 text-rose-700 border-rose-200" },
    { emoji: "💕", label: "She Can't Say No", color: "bg-red-50 text-red-700 border-red-200" },
    { emoji: "👁️", label: "ASCII Pixel Eyes", color: "bg-cyan-50 text-cyan-800 border-cyan-200" },
    { emoji: "🥺", label: "Cute Forgive Me", color: "bg-purple-50 text-purple-700 border-purple-200" },
    { emoji: "🎁", label: "Romantic Surprise", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { emoji: "🎂", label: "Birthday Love Wish", color: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200" },
    { emoji: "🌆", label: "Kolkata Date Night", color: "bg-sky-50 text-sky-700 border-sky-200" },
    { emoji: "🌿", label: "Dreamy Sunset Date", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#faf8f6] flex flex-col font-sans text-slate-800 antialiased overflow-x-hidden">
      {/* Header */}
      <header className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-6 flex items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl sm:text-3xl font-bold text-rose-500 font-pacifico tracking-wider group-hover:scale-105 transition-transform flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
            OurStory <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-rose-500 text-rose-500 inline-block" />
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link
            href="/login"
            className="px-2 sm:px-4 py-2 rounded-full font-bold text-xs sm:text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition whitespace-nowrap"
          >
            Login
          </Link>
          <Link
            href="/dashboard"
            className="px-3 sm:px-5 py-2 rounded-full font-bold text-xs sm:text-sm bg-rose-500 text-white shadow-md shadow-rose-200 hover:bg-rose-600 transition flex items-center gap-1 sm:gap-1.5 whitespace-nowrap"
          >
            <span className="sm:hidden">Propose</span>
            <span className="hidden sm:inline">Propose Now</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-6 sm:pt-16 pb-10 sm:pb-16 max-w-5xl mx-auto w-full">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-normal sm:tracking-tight leading-[1.1] sm:leading-[1.16] max-w-3xl mb-4 sm:mb-5">
          Give her a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600">
            proposal she will never forget.
          </span>
        </h1>

        <p className="text-[15px] sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-6 sm:mb-8">
          Turn your feelings into a private, interactive page with music, photos, and a custom message — ready to share on WhatsApp in 2 minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <Link
            href="/dashboard/builder"
            className="w-full sm:w-auto px-8 py-3 sm:py-3.5 rounded-full font-bold bg-rose-500 text-white shadow-lg shadow-rose-500/25 hover:bg-rose-600 transition flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <Heart className="w-5 h-5 fill-white" />
            <span>Create Her Proposal</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-6 py-3 sm:py-3.5 rounded-full font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition text-sm sm:text-base text-center"
          >
            Explore Demos
          </Link>
        </div>

        {/* Templates Strip */}
        <section className="w-full mt-10 sm:mt-20 rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 px-3 sm:px-8 py-5 sm:py-8 shadow-sm">
          <p className="text-xs font-bold text-rose-500 uppercase tracking-[0.12em] sm:tracking-widest mb-4 sm:mb-5 text-center">
            Ready-To-Use Templates
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {themes.map((t) => (
              <Link
                key={t.label}
                href="/dashboard"
                className={`flex items-center gap-2 px-2.5 sm:px-3 py-2.5 rounded-xl sm:rounded-2xl border text-xs sm:text-sm font-semibold hover:scale-[1.02] transition ${t.color}`}
              >
                <span className="text-base">{t.emoji}</span>
                <span className="leading-tight text-left">{t.label}</span>
              </Link>
            ))}
          </div>
          <div className="mt-5 text-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-rose-600 transition-colors"
            >
              Browse all templates <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400 font-medium">
        <div className="flex items-center gap-2">
          <span className="font-pacifico text-rose-500 text-base">OurStory</span>
          <span>&copy; {new Date().getFullYear()} OurStory</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <Link href="/dashboard" className="hover:text-rose-500 transition">Dashboard</Link>
          <Link href="/login" className="hover:text-rose-500 transition">Login</Link>
          <Link href="/dashboard/builder" className="hover:text-rose-500 transition">Builder</Link>
          <Link href="/privacy" className="hover:text-rose-500 transition">Privacy</Link>
          <Link href="/terms" className="hover:text-rose-500 transition">Terms</Link>
          <a href="mailto:support@ourstories.shop" className="hover:text-rose-500 transition">Contact</a>
        </div>
      </footer>
    </div>
  );
}
