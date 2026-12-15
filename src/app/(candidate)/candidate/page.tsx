"use client";

/**
 * /candidate — Candidate Home Dashboard
 */

import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Sparkles, Briefcase, FileText, BrainCircuit, ArrowRight,
  CheckCircle2, Clock, XCircle, Star, Award,
  ChevronRight, Building2, MapPin, Zap, TrendingUp,
} from "lucide-react";

/* ── Demo data ─────────────────────────────────────────────────────────── */
const DEMO_STATS = [
  { label: "Jobs Applied",       value: "4",  sub: "+1 this week", color: "text-violet-600",  bg: "bg-violet-50",  border: "border-violet-100", icon: <FileText size={20} /> },
  { label: "Shortlisted",        value: "2",  sub: "2 companies",  color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", icon: <CheckCircle2 size={20} /> },
  { label: "Interviews Pending", value: "1",  sub: "This month",   color: "text-amber-600",   bg: "bg-amber-50",   border: "border-amber-100",  icon: <Clock size={20} /> },
  { label: "AI Prep Score",      value: "78", sub: "/ 100",        color: "text-cyan-600",    bg: "bg-cyan-50",    border: "border-cyan-100",   icon: <Award size={20} /> },
];

const RECENT_APPS = [
  { company: "Accenture India", role: "Software Engineer",  status: "SHORTLISTED", date: "Jun 20" },
  { company: "Infosys",         role: "Systems Engineer",   status: "PENDING",     date: "Jun 18" },
  { company: "TCS Digital",     role: "Frontend Developer", status: "SHORTLISTED", date: "Jun 15" },
  { company: "Wipro",           role: "Data Analyst",       status: "REJECTED",    date: "Jun 10" },
];

const UPCOMING_JOBS = [
  { company: "Google India", role: "STEP Intern",       ctc: "₹45 LPA", deadline: "Jul 5",  tags: ["DSA", "ML"] },
  { company: "Microsoft",    role: "Software Engineer", ctc: "₹40 LPA", deadline: "Jul 8",  tags: ["Cloud", "C#"] },
  { company: "Amazon",       role: "SDE-I",             ctc: "₹35 LPA", deadline: "Jul 12", tags: ["DSA", "AWS"] },
];

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  SHORTLISTED: { label: "Shortlisted",  color: "text-emerald-700", bg: "bg-emerald-50 border border-emerald-100", dot: "bg-emerald-500" },
  PENDING:     { label: "Under Review", color: "text-amber-700",   bg: "bg-amber-50 border border-amber-100",     dot: "bg-amber-400" },
  REJECTED:    { label: "Not Selected", color: "text-rose-600",    bg: "bg-rose-50 border border-rose-100",       dot: "bg-rose-500" },
  OFFERED:     { label: "Offer Received",color:"text-violet-700",  bg: "bg-violet-50 border border-violet-100",   dot: "bg-violet-500" },
};

export default function CandidateHome() {
  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-7">

      {/* ── Welcome banner ── */}
      <div
        className="relative rounded-2xl p-7 overflow-hidden text-white"
        style={{ background: "linear-gradient(135deg,#7c3aed,#8b5cf6 50%,#a78bfa)" }}
      >
        {/* Subtle dot grid */}
        <div className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        {/* Decorative blob */}
        <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, white, transparent)" }} />

        <div className="relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white/90 text-[11px] font-semibold tracking-wide uppercase mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Season 2026 · Active
          </div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight mb-1.5">
            Welcome back, Arjun! 👋
          </h1>
          <p className="text-white/65 text-sm mb-6 max-w-md">
            You&apos;re shortlisted at <span className="text-white font-semibold">2 companies</span>. Keep up the great work — you&apos;re on the right track!
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/candidate/jobs"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-violet-700 text-sm font-semibold hover:bg-violet-50 transition-all shadow-lg shadow-black/15">
              <Briefcase size={14} /> Browse Jobs <ArrowRight size={13} />
            </Link>
            <Link href="/candidate/prep"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 text-white text-sm font-semibold hover:bg-white/25 transition-all border border-white/25">
              <BrainCircuit size={14} /> Practice Interview
            </Link>
          </div>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {DEMO_STATS.map((s) => (
          <div
            key={s.label}
            className={cn(
              "relative rounded-2xl border p-5 flex flex-col gap-4 overflow-hidden transition-shadow hover:shadow-md",
              s.bg, s.border
            )}
          >
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-white shadow-sm", s.color)}>
              {s.icon}
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <p className={cn("text-3xl font-bold tracking-tight", s.color)}>{s.value}</p>
                {s.sub && <span className="text-xs text-gray-400 font-medium">{s.sub}</span>}
              </div>
              <p className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Main content grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* ── Recent Applications ── */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          {/* Card header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center">
                <FileText size={14} className="text-violet-500" />
              </div>
              <h2 className="text-sm font-semibold text-gray-800">My Applications</h2>
              <span className="px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px] font-semibold">
                {RECENT_APPS.length}
              </span>
            </div>
            <Link
              href="/candidate/applications"
              className="flex items-center gap-0.5 text-xs text-violet-600 hover:text-violet-800 font-medium transition-colors"
            >
              View all <ChevronRight size={13} />
            </Link>
          </div>

          {/* Application rows */}
          <div className="divide-y divide-gray-50">
            {RECENT_APPS.map((app, i) => {
              const cfg = STATUS_CONFIG[app.status];
              return (
                <div
                  key={i}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50/70 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center shrink-0 border border-violet-100">
                      <Building2 size={15} className="text-violet-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800 leading-none truncate">{app.company}</p>
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{app.role}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0 ml-3">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold",
                      cfg.bg, cfg.color
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", cfg.dot)} />
                      {cfg.label}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium">{app.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Upcoming Drives ── */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          {/* Card header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center">
                <Zap size={14} className="text-amber-500" />
              </div>
              <h2 className="text-sm font-semibold text-gray-800">Upcoming Drives</h2>
              <span className="px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px] font-semibold">
                {UPCOMING_JOBS.length}
              </span>
            </div>
            <Link
              href="/candidate/jobs"
              className="flex items-center gap-0.5 text-xs text-violet-600 hover:text-violet-800 font-medium transition-colors"
            >
              Browse all <ChevronRight size={13} />
            </Link>
          </div>

          {/* Drive rows */}
          <div className="divide-y divide-gray-50">
            {UPCOMING_JOBS.map((job, i) => (
              <div key={i} className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50/70 transition-colors group">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center shrink-0 border border-amber-100">
                    <Briefcase size={15} className="text-amber-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 leading-none truncate">{job.company}</p>
                    <p className="text-xs text-gray-400 mt-0.5 truncate">{job.role}</p>
                    <div className="flex gap-1 mt-1.5">
                      {job.tags.map((t) => (
                        <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="text-sm font-bold text-emerald-600">{job.ctc}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1 justify-end">
                    <Clock size={9} /> Closes {job.deadline}
                  </p>
                  <Link href="/candidate/jobs"
                    className="opacity-0 group-hover:opacity-100 mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold text-violet-600 hover:text-violet-800 transition-all">
                    Apply <ArrowRight size={10} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── AI Prep nudge ── */}
      <div className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-fuchsia-50 p-5 flex items-center gap-5 shadow-sm">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shrink-0 shadow-lg shadow-violet-200">
          <BrainCircuit size={22} className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h3 className="text-sm font-semibold text-gray-800">Boost your interview readiness</h3>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-100 border border-violet-200">
              <TrendingUp size={9} className="text-violet-600" />
              <span className="text-[10px] font-bold text-violet-600">78 / 100</span>
            </div>
          </div>
          <p className="text-xs text-gray-500">Practice more to hit <span className="font-semibold text-gray-700">90+</span> before your interviews. Every session counts!</p>
        </div>
        <Link href="/candidate/prep"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-lg shadow-violet-200 transition-all hover:scale-[1.02]">
          Practice Now <ArrowRight size={14} />
        </Link>
      </div>

    </div>
  );
}
