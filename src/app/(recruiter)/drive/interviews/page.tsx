/**
 * app/(recruiter)/drive/interviews/page.tsx
 * Live interview schedule — fetches offers with candidate + job + company data.
 */

import prisma from "@/lib/prisma";
import { CalendarDays, Clock, Building2, User, CheckCircle2, XCircle, Hourglass } from "lucide-react";

export const dynamic = "force-dynamic";

// Round-robin mock time slots to make it feel like a real schedule
const TIME_SLOTS = [
  "09:00 AM", "09:45 AM", "10:30 AM", "11:15 AM",
  "12:00 PM", "02:00 PM", "02:45 PM", "03:30 PM",
  "04:15 PM", "05:00 PM",
];

const PANELS = ["Panel A – DSA", "Panel B – System Design", "Panel C – HR", "Panel D – Managerial"];
const VENUES = ["Room 101", "Room 202", "Lab 3", "Seminar Hall", "Online – Meet"];

const STATUS_CONFIG: Record<string, { label: string; icon: React.ElementType; cls: string }> = {
  ACCEPTED:  { label: "Confirmed",  icon: CheckCircle2, cls: "bg-emerald-50 text-emerald-700 border border-emerald-200" },
  PENDING:   { label: "Scheduled",  icon: Hourglass,    cls: "bg-amber-50  text-amber-700  border border-amber-200"   },
  REJECTED:  { label: "Cancelled",  icon: XCircle,      cls: "bg-red-50    text-red-700    border border-red-200"     },
};

export default async function InterviewsPage() {
  const offers = await prisma.offer.findMany({
    include: {
      candidate: true,
      job: { include: { company: true } },
    },
    orderBy: { id: "asc" },
  });

  // Group by company
  const byCompany = offers.reduce<Record<string, typeof offers>>((acc, offer) => {
    const name = offer.job.company.name;
    if (!acc[name]) acc[name] = [];
    acc[name].push(offer);
    return acc;
  }, {});

  const totalScheduled = offers.filter((o) => o.status === "PENDING").length;
  const totalConfirmed = offers.filter((o) => o.status === "ACCEPTED").length;
  const totalCancelled = offers.filter((o) => o.status === "REJECTED").length;

  return (
    <div className="min-h-full p-6 space-y-8 bg-white">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Interview Schedule</h1>
          <p className="text-sm text-gray-500 mt-1">
            {offers.length} interviews across {Object.keys(byCompany).length} companies — Placement Season 2026
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold shrink-0">
          <CalendarDays size={12} />
          Jun 3 – Jun 14, 2026
        </div>
      </div>

      {/* ── Stat row ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Scheduled",  value: totalScheduled, cls: "text-amber-600",   bg: "bg-amber-50  border-amber-200"   },
          { label: "Confirmed",  value: totalConfirmed, cls: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
          { label: "Cancelled",  value: totalCancelled, cls: "text-red-600",     bg: "bg-red-50    border-red-200"     },
        ].map((s) => (
          <div key={s.label} className={`rounded-xl p-4 border ${s.bg} flex flex-col gap-1 bg-white shadow-sm`}>
            <p className="text-xs text-gray-400 uppercase tracking-wide">{s.label}</p>
            <p className={`text-3xl font-bold ${s.cls}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* ── Per-company interview blocks ────────────────────────────────── */}
      <div className="space-y-6">
        {Object.entries(byCompany).map(([company, companyOffers]) => (
          <section key={company} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            {/* Company header */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-100 bg-gray-50">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                <Building2 size={15} />
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900">{company}</p>
                <p className="text-xs text-gray-400">{companyOffers.length} interview slot{companyOffers.length !== 1 ? "s" : ""}</p>
              </div>
            </div>

            {/* Interview rows */}
            <div className="divide-y divide-gray-100">
              {companyOffers.map((offer, idx) => {
                const status = STATUS_CONFIG[offer.status] ?? STATUS_CONFIG.PENDING;
                const StatusIcon = status.icon;
                const slot = TIME_SLOTS[idx % TIME_SLOTS.length];
                const panel = PANELS[idx % PANELS.length];
                const venue = VENUES[idx % VENUES.length];

                return (
                  <div
                    key={offer.id}
                    className="grid grid-cols-[1fr_auto] gap-4 px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      {/* Avatar */}
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0">
                        <User size={15} className="text-white" />
                      </div>
                      {/* Info */}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{offer.candidate.name}</p>
                        <p className="text-xs text-gray-400 truncate">{offer.candidate.college}</p>
                      </div>
                      {/* Role */}
                      <div className="hidden md:block min-w-0 pl-2 border-l border-gray-200">
                        <p className="text-xs text-gray-600 truncate">{offer.job.title}</p>
                        <p className="text-[11px] text-gray-400">{panel}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      {/* Time + venue */}
                      <div className="hidden sm:flex flex-col items-end gap-0.5">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock size={11} />
                          {slot}
                        </div>
                        <p className="text-[11px] text-gray-400">{venue}</p>
                      </div>
                      {/* Status badge */}
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${status.cls}`}>
                        <StatusIcon size={11} />
                        {status.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

    </div>
  );
}
