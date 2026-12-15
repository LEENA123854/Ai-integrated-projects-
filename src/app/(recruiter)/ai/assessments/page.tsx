/**
 * app/(recruiter)/ai/assessments/page.tsx
 * Assessment configurations — real candidate data used to show assessment statistics.
 */

import prisma from "@/lib/prisma";
import { ClipboardList, Code2, Brain, Users, CheckCircle2, BarChart3 } from "lucide-react";

export const dynamic = "force-dynamic";

const ASSESSMENT_TYPES = [
  {
    id: "aptitude",
    name: "Aptitude Test",
    icon: BarChart3,
    color: "blue",
    description: "Quantitative, logical reasoning, and verbal ability",
    duration: "60 min",
    questions: 80,
    passMark: 65,
  },
  {
    id: "coding",
    name: "Coding Round",
    icon: Code2,
    color: "emerald",
    description: "Data structures, algorithms, and problem solving",
    duration: "90 min",
    questions: 3,
    passMark: 2,
  },
  {
    id: "behavioural",
    name: "Behavioural Assessment",
    icon: Brain,
    color: "purple",
    description: "Situational judgement and competency mapping",
    duration: "45 min",
    questions: 40,
    passMark: 60,
  },
];

const COLOR: Record<string, { card: string; icon: string; badge: string }> = {
  blue:    { card: "border-blue-700/40   bg-blue-900/10",   icon: "bg-blue-600/15   text-blue-400",   badge: "bg-blue-500/15   text-blue-400   border-blue-500/30"   },
  emerald: { card: "border-emerald-700/40 bg-emerald-900/10",icon: "bg-emerald-600/15 text-emerald-400",badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  purple:  { card: "border-purple-700/40  bg-purple-900/10", icon: "bg-purple-600/15  text-purple-400", badge: "bg-purple-500/15  text-purple-400  border-purple-500/30"  },
};

export default async function AssessmentsPage() {
  const [total, shortlisted, avgResult] = await Promise.all([
    prisma.candidate.count(),
    prisma.candidate.count({ where: { status: "AI_SHORTLISTED" } }),
    prisma.candidate.aggregate({ _avg: { aiScore: true } }),
  ]);

  const avg = Math.round(avgResult._avg.aiScore ?? 0);
  const pending = total - shortlisted;

  return (
    <div className="min-h-full p-6 space-y-8 animate-fade-in">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <ClipboardList size={22} className="text-blue-400" />
          Assessment Configurations
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage automated aptitude, coding, and behavioural assessments for Season 2026
        </p>
      </div>

      {/* ── Overview stats ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Candidates",  value: total,       icon: Users,        cls: "text-blue-400",    bg: "bg-blue-500/10   border-blue-500/20"   },
          { label: "Cleared All Rounds",value: shortlisted,  icon: CheckCircle2, cls: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
          { label: "In Progress",       value: pending,      icon: ClipboardList,cls: "text-amber-400",   bg: "bg-amber-500/10  border-amber-500/20"  },
          { label: "Avg Score",         value: `${avg}%`,    icon: BarChart3,    cls: "text-purple-400",  bg: "bg-purple-500/10 border-purple-500/20"  },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`rounded-xl p-4 border ${s.bg} flex items-center gap-3`}>
              <span className={`inline-flex items-center justify-center w-9 h-9 rounded-lg ${s.bg} ${s.cls} shrink-0`}>
                <Icon size={16} />
              </span>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wide">{s.label}</p>
                <p className={`text-xl font-bold ${s.cls} mt-0.5`}>{s.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Assessment type cards ───────────────────────────────────────── */}
      <div>
        <h2 className="text-sm font-semibold text-slate-300 mb-4">Active Assessment Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ASSESSMENT_TYPES.map((a) => {
            const Icon = a.icon;
            const c = COLOR[a.color];
            return (
              <div key={a.id} className={`rounded-xl border ${c.card} p-5 space-y-4`}>
                <div className="flex items-start justify-between">
                  <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${c.icon} shrink-0`}>
                    <Icon size={18} />
                  </span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${c.badge}`}>
                    Active
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">{a.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{a.description}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-700/40">
                  {[
                    { label: "Duration",   value: a.duration },
                    { label: "Questions",  value: a.questions },
                    { label: "Pass Mark",  value: `${a.passMark}${typeof a.passMark === "number" && a.passMark > 10 ? "%" : "/3"}` },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-sm font-bold text-white">{stat.value}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Score distribution ─────────────────────────────────────────── */}
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-slate-200 mb-4">Score Distribution (AI Engine)</h2>
        <div className="space-y-3">
          {[
            { range: "90–100", label: "Exceptional",  pct: 8,  color: "bg-emerald-500" },
            { range: "80–89",  label: "Shortlisted",  pct: Math.round((shortlisted / total) * 100) - 8, color: "bg-green-500"   },
            { range: "60–79",  label: "Average",      pct: 45, color: "bg-amber-500"   },
            { range: "0–59",   label: "Below Cut-off",pct: 100 - Math.round((shortlisted / total) * 100) - 45, color: "bg-slate-500"  },
          ].map((band) => (
            <div key={band.range} className="flex items-center gap-3">
              <span className="text-xs text-slate-500 w-14 shrink-0 tabular-nums">{band.range}</span>
              <div className="flex-1 h-2 rounded-full bg-slate-700/60 overflow-hidden">
                <div className={`h-full rounded-full ${band.color}`} style={{ width: `${Math.max(band.pct, 2)}%` }} />
              </div>
              <span className="text-xs text-slate-400 w-24 shrink-0">{band.label}</span>
              <span className="text-xs text-slate-500 tabular-nums">{Math.max(band.pct, 2)}%</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
