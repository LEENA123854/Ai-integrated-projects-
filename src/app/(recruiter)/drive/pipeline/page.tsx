/**
 * app/(recruiter)/drive/pipeline/page.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Candidate Pipeline — Server Component for stats + Client Component for
 * interactive stage management.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import prisma from "@/lib/prisma";
import CandidateList from "@/components/CandidatePipeline";
import { Users, Brain, CalendarCheck, CheckCircle2, TrendingUp, XCircle } from "lucide-react";

export const dynamic = "force-dynamic";

// ── Stat card ─────────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  title,
  value,
  color,
}: {
  icon: React.ElementType;
  title: string;
  value: number;
  color: string;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex items-center gap-4 shadow-sm">
      <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${color}`}>
        <Icon size={18} />
      </span>
      <div>
        <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{title}</p>
        <p className="text-2xl font-bold text-gray-900 leading-none mt-0.5">{value}</p>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function PipelinePage() {
  const [
    appliedCount,
    shortlistedCount,
    interviewCount,
    selectedCount,
    rejectedCount,
    totalCount,
  ] = await Promise.all([
    prisma.candidate.count({ where: { status: "PENDING"        } }),
    prisma.candidate.count({ where: { status: "AI_SHORTLISTED" } }),
    prisma.candidate.count({ where: { status: "INTERVIEW"      } }),
    prisma.candidate.count({ where: { status: "ACCEPTED"       } }),
    prisma.candidate.count({ where: { status: "REJECTED"       } }),
    prisma.candidate.count(),
  ]);

  return (
    <div className="min-h-full p-6 space-y-8 animate-fade-in bg-gray-50">

      {/* ── Page header ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Candidate List
          </h1>
          <p className="text-sm text-gray-400 mt-1">
          View and manage all {totalCount} candidates across every stage
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
                         bg-blue-50 border border-blue-200 text-blue-600
                         text-xs font-semibold">
          <TrendingUp size={12} />
          {totalCount} Total
        </span>
      </div>

      {/* ── Pipeline stat cards ───────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatCard icon={Users}         title="Applied"     value={appliedCount}     color="bg-slate-700/60 text-slate-400"    />
        <StatCard icon={Brain}         title="Shortlisted" value={shortlistedCount} color="bg-emerald-500/15 text-emerald-400" />
        <StatCard icon={CalendarCheck} title="Interview"   value={interviewCount}   color="bg-amber-500/15 text-amber-400"    />
        <StatCard icon={CheckCircle2}  title="Selected"    value={selectedCount}    color="bg-blue-500/15 text-blue-400"      />
        <StatCard icon={XCircle}       title="Rejected"    value={rejectedCount}    color="bg-rose-500/15 text-rose-400"      />
      </div>

      {/* ── Interactive pipeline (Client Component) ───────────────────── */}
      <CandidateList />

    </div>
  );
}

