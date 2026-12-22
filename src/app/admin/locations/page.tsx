"use client";

import { useEffect, useState } from "react";
import { CalendarRange, Eye, Globe2, Info, Loader2, MapPinned, ShieldAlert, Users } from "lucide-react";
import { getAdminLocationAnalytics } from "@/app/admin/actions";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";

type LocationAnalytics = Awaited<ReturnType<typeof getAdminLocationAnalytics>>;
type LocationRow = LocationAnalytics["recipientLocations"][number];

function LocationTable({ title, rows, countLabel }: { title: string; rows: LocationRow[]; countLabel: string }) {
  return (
    <section className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <span className="text-xs text-slate-500">Top {rows.length}</span>
      </div>
      <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#111827]">
        {rows.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-slate-500">No location data in this time range.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-900/70 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">City / Country</th>
                  <th className="px-4 py-3 font-semibold">Approx. coordinates</th>
                  <th className="px-4 py-3 text-right font-semibold">{countLabel}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {rows.map((row, index) => (
                  <tr key={`${row.country}-${row.city}-${row.latitude}-${row.longitude}-${index}`} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-slate-200">{[row.city, row.country].filter(Boolean).join(", ") || "Unknown location"}</td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">
                      {row.latitude == null || row.longitude == null
                        ? "Not available"
                        : `${row.latitude.toFixed(1)}, ${row.longitude.toFixed(1)}`}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-slate-300">{row.count.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default function LocationsPage() {
  const { user, isLoading: authLoading } = useAdminAuth();
  const canView = user?.role === "admin" || user?.role === "super_admin";
  const [view, setView] = useState<"dashboard" | "stats">("dashboard");
  const [days, setDays] = useState<7 | 30 | 90>(30);
  const [data, setData] = useState<LocationAnalytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!canView) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError("");
    getAdminLocationAnalytics(days)
      .then((result) => { if (active) setData(result); })
      .catch((reason) => { if (active) setError(reason.message || "Could not load location analytics."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [days, authLoading, canView]);

  const metrics = data ? [
    { title: "Recipient views", value: data.recipientViews, detail: `${data.locatedRecipientViews.toLocaleString()} with location (${data.recipientCoverage}%)`, icon: Eye },
    { title: "Recipient countries", value: data.recipientCountries, detail: "Approximate view locations", icon: Globe2 },
    { title: "New senders", value: data.newSenders, detail: `${data.locatedSenders.toLocaleString()} with location (${data.senderCoverage}%)`, icon: Users },
    { title: "Sender countries", value: data.senderCountries, detail: "Approximate signup locations", icon: MapPinned },
  ] : [];

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">Location Analytics</h1>
          <p className="mt-1 text-sm text-slate-400">Aggregated sender signups and recipient page views by approximate location.</p>
        </div>
        <div className="flex items-center gap-1 self-start rounded-lg border border-slate-800 bg-[#111827] p-1 sm:self-auto" role="group" aria-label="Analytics date range">
          <CalendarRange className="ml-2 mr-1 h-4 w-4 text-slate-500" />
          {([7, 30, 90] as const).map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setDays(range)}
              aria-pressed={days === range}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${days === range ? "bg-indigo-500/20 text-indigo-300" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
            >
              {range}d
            </button>
          ))}
        </div>
      </header>

      <div className="flex gap-5 border-b border-slate-800" role="tablist" aria-label="Location analytics views">
        {(["dashboard", "stats"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={view === tab}
            onClick={() => setView(tab)}
            className={`border-b-2 px-1 pb-3 text-sm font-semibold capitalize transition ${view === tab ? "border-indigo-400 text-white" : "border-transparent text-slate-500 hover:text-slate-300"}`}
          >
            {tab === "dashboard" ? "Dashboard" : "Stats"}
          </button>
        ))}
      </div>

      {authLoading || (canView && loading) ? (
        <div className="flex min-h-64 items-center justify-center"><Loader2 className="h-7 w-7 animate-spin text-indigo-400" /></div>
      ) : !canView ? (
        <p className="rounded-lg border border-slate-800 bg-[#111827] p-4 text-sm text-slate-400">Location analytics are available to administrators only.</p>
      ) : error ? (
        <div className="flex items-start gap-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-4 text-sm text-rose-300">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" /><p>{error}</p>
        </div>
      ) : data ? (
        <>
          {view === "dashboard" ? (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <section key={metric.title} className="min-w-0 rounded-lg border border-slate-800 bg-[#111827] p-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-400"><Icon className="h-4 w-4 text-indigo-300" />{metric.title}</div>
                      <p className="mt-3 text-2xl font-bold tabular-nums text-white">{metric.value.toLocaleString()}</p>
                      <p className="mt-1 text-xs text-slate-500">{metric.detail}</p>
                    </section>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <LocationTable title="Recipient locations" rows={data.recipientLocations.slice(0, 5)} countLabel="Views" />
                <LocationTable title="Sender signup locations" rows={data.senderLocations.slice(0, 5)} countLabel="Signups" />
              </div>

            </>
          ) : (
            <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
              <LocationTable title="Recipient view statistics" rows={data.recipientLocations} countLabel="Views" />
              <LocationTable title="Sender signup statistics" rows={data.senderLocations} countLabel="Signups" />
            </div>
          )}

          <div className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            <p>Age group analytics are not collected. We do not infer anyone&apos;s age from location or activity.</p>
          </div>

          <p className="text-xs leading-relaxed text-slate-500">
            Location is estimated from the network IP at signup or page view and coordinates are rounded to 0.1°. No raw IP or precise device GPS is stored. Historical locations remain unknown when they were not recorded.
          </p>
        </>
      ) : null}
    </div>
  );
}