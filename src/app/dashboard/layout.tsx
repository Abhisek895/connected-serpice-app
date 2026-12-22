import type { Metadata } from "next";
import DashboardSidebar from "./DashboardSidebar";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Dashboard | OurStory",
  description: "Manage your romantic proposals, memories, and live responses.",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col md:flex-row min-h-[100dvh] md:h-[100dvh] md:overflow-hidden bg-[#faf8f6] font-sans antialiased overflow-x-hidden">
      {/* Sidebar & Mobile Top Navigation */}
      <DashboardSidebar />
      
      {/* Main Content Viewport — ONLY this scrolls on desktop */}
      <main className="flex-1 min-w-0 md:h-full overflow-y-auto pt-16 pb-24 md:pt-6 md:pb-8">
        <div className="p-3.5 sm:p-6 md:p-8 max-w-[1600px] mx-auto w-full">
          {children}
        </div>
      </main>

      {/* Mobile FAB — Create New + */}
      <Link
        href="/dashboard/builder"
        aria-label="Create new page"
        className="md:hidden fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-1.5 px-4 min-h-[46px] bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm rounded-full shadow-lg shadow-rose-900/25 transition-all active:scale-95"
      >
        <span className="text-lg leading-none">+</span>
        <span>Create</span>
      </Link>
    </div>
  );
}
