/**
 * Dashboard Page — Recruiter Portal
 * ─────────────────────────────────────────────────────────────────────────
 * Route: /dashboard  (inside (recruiter) route group)
 *
 * Layout:
 *  ┌─────────────────────────────────────────────────────┐
 *  │  Page header: greeting + season summary             │
 *  ├─────────────┬───────────────────────────────────────┤
 *  │  Metric     │  Metric     │  Metric    │  Metric    │  (4 cols)
 *  ├─────────────┴───────────────────────────────────────┤
 *  │  HR Analytics: Charts, Donut, Branch, Skills        │  (NEW)
 *  ├─────────────┴──────────────────────┬────────────────┤
 *  │  Active Placement Pipeline (Kanban)│  AI Eval Flags │
 *  └────────────────────────────────────┴────────────────┘
 * ─────────────────────────────────────────────────────────────────────────
 */

import React from "react";
import MetricCard        from "@/components/dashboard/MetricCard";
import PipelineBoard     from "@/components/dashboard/PipelineBoard";
import AIFlagsPanel      from "@/components/dashboard/AIFlagsPanel";
import HRAnalyticsCharts from "@/components/dashboard/HRAnalyticsCharts";
import prisma from "@/lib/prisma";
import {
  Users,
  Sparkles,
  BarChart3,
  Clock,
  CalendarDays,
  Building2,
  TrendingUp,
  Zap,
} from "lucide-react";

/* ── Live DB data ────────────────────────────────────────────────────── */
async function getDashboardData() {
  const [candidates, companies, jobs, offers, shortlisted, avgScoreResult] =
    await Promise.all([
      prisma.candidate.count(),
      prisma.company.count(),
      prisma.job.count(),
      prisma.offer.count(),
      prisma.candidate.count({ where: { status: "AI_SHORTLISTED" } }),
      prisma.candidate.aggregate({ _avg: { aiScore: true } }),
    ]);

  const avgScore = Math.round(avgScoreResult._avg.aiScore ?? 0);
  const shortlistRate = candidates > 0
    ? ((shortlisted / candidates) * 100).toFixed(1)
    : "0.0";

  return { candidates, companies, jobs, offers, shortlisted, avgScore, shortlistRate };
}

/* ── Metric card data (built at render time with live data) ──────────── */
function buildMetrics(data: Awaited<ReturnType<typeof getDashboardData>>) {
  return [
    {
      title:       "Total Candidates",
      value:       data.candidates.toLocaleString(),
      delta:       "+18.2%",
      deltaType:   "positive" as const,
      icon:        <Users size={18} />,
      accentColor: "blue"    as const,
      subtext:     `${data.companies} active companies`,
    },
    {
      title:       "AI Shortlisted",
      value:       data.shortlisted.toLocaleString(),
      delta:       "+9.7%",
      deltaType:   "positive" as const,
      icon:        <Sparkles size={18} />,
      accentColor: "indigo"  as const,
      subtext:     `${data.shortlistRate}% shortlist rate`,
    },
    {
      title:       "Avg. AI Score",
      value:       `${data.avgScore}/100`,
      delta:       "+2.1%",
      deltaType:   "positive" as const,
      icon:        <BarChart3 size={18} />,
      accentColor: "emerald" as const,
      subtext:     "Model v2.1 — live",
    },
    {
      title:       "Total Offers",
      value:       data.offers.toLocaleString(),
      delta:       "+22%",
      deltaType:   "positive" as const,
      icon:        <Clock size={18} />,
      accentColor: "amber"   as const,
      subtext:     `Across ${data.jobs} open jobs`,
    },
  ];
}

/* ── Quick Stats bar data ─────────────────────────────────────────────── */
const QUICK_STATS = [
  { icon: <CalendarDays size={13} />, label: "Next Drive",      value: "Jun 3 · IIT Bombay" },
  { icon: <Building2    size={13} />, label: "Active Companies", value: "14"                 },
  { icon: <TrendingUp   size={13} />, label: "Offers Accepted",  value: "38 / 52"            },
  { icon: <Zap          size={13} />, label: "AI Jobs Running",  value: "3"                  },
];

/* ── Dashboard Page ──────────────────────────────────────────────────── */
export default async function DashboardPage() {
  const data = await getDashboardData();
  return (
    <div className="min-h-full p-6 space-y-6 animate-fade-in">

      {/* ── Page header ─────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Good afternoon, Ananya 👋
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Placement Season 2026 is live — here&apos;s your real-time snapshot.
          </p>
        </div>

        {/* Season badge */}
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl
                        bg-gradient-to-r from-blue-900/40 to-indigo-900/40
                        border border-blue-800/40 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              Season Active
            </span>
          </div>
          <div className="w-px h-4 bg-slate-700" />
          <span className="text-xs text-slate-300 font-medium">Batch 2026</span>
        </div>
      </div>

      {/* ── Quick stats bar ──────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {QUICK_STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg
                       bg-surface-card border border-surface-border"
          >
            <span className="text-slate-500">{stat.icon}</span>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wide">{stat.label}</p>
              <p className="text-xs font-semibold text-slate-200">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Metric cards ────────────────────────────────────────────── */}
      <section aria-label="Key metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {buildMetrics(data).map((m) => (
          <MetricCard key={m.title} {...m} />
        ))}
      </section>

      {/* ── HR Analytics Charts ──────────────────────────────────────── */}
      <section aria-label="HR Analytics">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={16} className="text-indigo-400" />
          <h2 className="text-base font-semibold text-slate-200">HR Analytics Dashboard</h2>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 ml-1">
            LIVE
          </span>
        </div>
        <HRAnalyticsCharts
          totalCandidates={data.candidates || 342}
          shortlisted={data.shortlisted || 89}
        />
      </section>

      {/* ── Main content: Pipeline + Flags panel ────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 items-start">

        {/* ── Active Placement Pipeline (Kanban) ──────────────────── */}
        <div
          className="bg-surface-card border border-surface-border rounded-xl p-5"
          aria-label="Active placement pipeline section"
        >
          <PipelineBoard />
        </div>

        {/* ── AI Evaluation Flags panel ───────────────────────────── */}
        <div
          className="bg-surface-card border border-surface-border rounded-xl p-5
                     xl:sticky xl:top-6 max-h-[640px] flex flex-col"
          aria-label="AI evaluation flags section"
        >
          <AIFlagsPanel />
        </div>

      </div>

      {/* ── Bottom spacer ───────────────────────────────────────────── */}
      <div className="h-6" aria-hidden />
    </div>
  );
}


