/**
 * app/(recruiter)/ai/shortlists/page.tsx
 * AI Shortlists — shows all AI_SHORTLISTED candidates with score breakdown.
 */

import prisma from "@/lib/prisma";
import { Sparkles, Brain, TrendingUp, GraduationCap, BarChart3 } from "lucide-react";

export const dynamic = "force-dynamic";

function ScoreBar({ score }: { score: number }) {
  const color =
    score >= 80 ? "from-emerald-500 to-green-400" :
    score >= 60 ? "from-amber-500 to-yellow-400" :
                  "from-slate-500 to-slate-400";

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 rounded-full bg-slate-700/60 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-xs tabular-nums font-semibold text-slate-300 w-8 text-right">{score}</span>
    </div>
  );
}

export default async function AIShortlistsPage() {
  const [shortlisted, total, avgResult, topScore] = await Promise.all([
    prisma.candidate.findMany({
      where: { status: "AI_SHORTLISTED" },
      orderBy: { aiScore: "desc" },
    }),
    prisma.candidate.count(),
    prisma.candidate.aggregate({ _avg: { aiScore: true }, where: { status: "AI_SHORTLISTED" } }),
    prisma.candidate.findFirst({ where: { status: "AI_SHORTLISTED" }, orderBy: { aiScore: "desc" } }),
  ]);

  const avgScore = Math.round(avgResult._avg.aiScore ?? 0);
  const shortlistRate = total > 0 ? ((shortlisted.length / total) * 100).toFixed(1) : "0";

  return (
    <div className="min-h-full p-6 space-y-8 animate-fade-in">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Sparkles size={22} className="text-indigo-400" />
            AI Shortlists
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Candidates automatically shortlisted by the AI engine (score ≥ 80)
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-600/15 border border-indigo-500/30 text-indigo-400 text-xs font-semibold shrink-0">
          <Brain size={12} />
          Model v2.1 — Live
        </span>
      </div>

      {/* ── Stat cards ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Shortlisted",    value: shortlisted.length.toString(), icon: Sparkles,   cls: "text-indigo-400",  bg: "bg-indigo-500/10 border-indigo-500/20" },
          { label: "Shortlist Rate", value: `${shortlistRate}%`,           icon: TrendingUp, cls: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
          { label: "Avg AI Score",   value: `${avgScore}/100`,             icon: BarChart3,  cls: "text-blue-400",    bg: "bg-blue-500/10   border-blue-500/20" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`rounded-xl p-5 border ${s.bg} flex items-center gap-4`}>
              <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${s.bg} ${s.cls} shrink-0`}>
                <Icon size={18} />
              </span>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">{s.label}</p>
                <p className={`text-2xl font-bold ${s.cls} mt-0.5`}>{s.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Top candidate spotlight ────────────────────────────────────── */}
      {topScore && (
        <div className="relative bg-gradient-to-r from-indigo-900/30 to-purple-900/20 border border-indigo-700/40 rounded-xl p-5 overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="relative flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
              {topScore.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-white font-semibold">{topScore.name}</p>
                <span className="px-2 py-0.5 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-[10px] font-bold uppercase">Top Score</span>
              </div>
              <p className="text-sm text-slate-400 flex items-center gap-1 mt-0.5">
                <GraduationCap size={12} /> {topScore.college}
              </p>
            </div>
            <div className="ml-auto text-right shrink-0">
              <p className="text-3xl font-black text-white">{topScore.aiScore}</p>
              <p className="text-xs text-slate-400">AI Score</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Shortlisted candidates grid ────────────────────────────────── */}
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-200">Shortlisted Candidates</h2>
          <span className="text-xs text-slate-500">{shortlisted.length} candidates</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/40 border-b border-slate-700/40">
              <tr>
                <th className="px-5 py-3 text-[11px] font-medium text-slate-500 uppercase tracking-wide">Rank</th>
                <th className="px-5 py-3 text-[11px] font-medium text-slate-500 uppercase tracking-wide">Candidate</th>
                <th className="px-5 py-3 text-[11px] font-medium text-slate-500 uppercase tracking-wide">College</th>
                <th className="px-5 py-3 text-[11px] font-medium text-slate-500 uppercase tracking-wide w-48">AI Score</th>
                <th className="px-5 py-3 text-[11px] font-medium text-slate-500 uppercase tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/30">
              {shortlisted.map((c, i) => (
                <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-3.5 text-slate-500 text-xs tabular-nums">#{i + 1}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {c.name.charAt(0)}
                      </div>
                      <span className="font-medium text-slate-200">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400">{c.college}</td>
                  <td className="px-5 py-3.5 w-48">
                    <ScoreBar score={c.aiScore} />
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <Sparkles size={10} />
                      AI Shortlisted
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
