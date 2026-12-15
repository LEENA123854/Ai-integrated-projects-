"use client";

/**
 * /candidate/applications — My Applications with AI Reasoning
 * Each application has an expandable "Why AI decided this" explainability panel.
 */

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  FileText, CheckCircle2, Clock, XCircle, Star,
  ChevronDown, Sparkles, Brain, BarChart3, Building2,
  GraduationCap, Code2, Lightbulb, AlertCircle,
  MessageSquare, ArrowRight,
} from "lucide-react";
import Link from "next/link";

type AppStatus = "SHORTLISTED" | "PENDING" | "REJECTED" | "INTERVIEW" | "OFFERED";

interface AIFactor {
  label: string; score: number; max: number; color: string;
  icon: React.ReactNode; note: string;
}

interface Application {
  id: number; company: string; role: string; status: AppStatus;
  date: string; aiScore: number; ctc: string; tier: string;
  aiVerdict: string; aiSummary: string; aiFactors: AIFactor[]; aiTip: string;
}

const APPLICATIONS: Application[] = [
  {
    id: 1, company: "Accenture India", role: "Software Engineer", status: "SHORTLISTED",
    date: "Jun 20", aiScore: 83, ctc: "₹8 LPA", tier: "Mass",
    aiVerdict: "Shortlisted — Score above threshold",
    aiSummary: "Your profile met all minimum requirements. Strong coding performance and academic record were the primary drivers. Skills match was solid for this role.",
    aiFactors: [
      { label: "Aptitude & Reasoning", score: 30, max: 35, color: "bg-blue-500",    icon: <Brain size={12}/>,         note: "Top quartile in aptitude test" },
      { label: "Coding Assessment",    score: 26, max: 30, color: "bg-emerald-500", icon: <Code2 size={12}/>,         note: "2/3 problems solved correctly" },
      { label: "College Tier",         score: 12, max: 20, color: "bg-violet-500",  icon: <GraduationCap size={12}/>, note: "IIT Bombay — Premier Institute" },
      { label: "Academic Record",      score: 9,  max: 10, color: "bg-amber-500",   icon: <BarChart3 size={12}/>,     note: "CGPA 8.4 — Excellent" },
      { label: "Behavioural Fit",      score: 6,  max: 5,  color: "bg-rose-400",    icon: <MessageSquare size={12}/>, note: "Strong communication signals" },
    ],
    aiTip: "You're in a strong position! Research Accenture's recent projects and prepare sharp answers about digital transformation for your interview.",
  },
  {
    id: 2, company: "Infosys", role: "Systems Engineer", status: "PENDING",
    date: "Jun 18", aiScore: 76, ctc: "₹6.5 LPA", tier: "Mass",
    aiVerdict: "Under Review — Close to threshold",
    aiSummary: "Your score is 76, just below the auto-shortlist threshold of 80. The application is being manually reviewed. Your coding assessment performance needs improvement.",
    aiFactors: [
      { label: "Aptitude & Reasoning", score: 27, max: 35, color: "bg-blue-500",    icon: <Brain size={12}/>,         note: "Above average — good score" },
      { label: "Coding Assessment",    score: 20, max: 30, color: "bg-amber-500",   icon: <Code2 size={12}/>,         note: "1/3 problems solved — needs work" },
      { label: "College Tier",         score: 18, max: 20, color: "bg-violet-500",  icon: <GraduationCap size={12}/>, note: "IIT Bombay — Premier" },
      { label: "Academic Record",      score: 8,  max: 10, color: "bg-amber-500",   icon: <BarChart3 size={12}/>,     note: "CGPA 8.4 — Good" },
      { label: "Behavioural Fit",      score: 3,  max: 5,  color: "bg-gray-400",    icon: <MessageSquare size={12}/>, note: "Neutral — improve communication" },
    ],
    aiTip: "Close the coding gap to push your score above 80. Practice 10 more LeetCode medium problems — focus on Arrays and Strings first.",
  },
  {
    id: 3, company: "TCS Digital", role: "Frontend Developer", status: "SHORTLISTED",
    date: "Jun 15", aiScore: 88, ctc: "₹7 LPA", tier: "Mass",
    aiVerdict: "Shortlisted — Strong Match",
    aiSummary: "Excellent score. React and JavaScript experience directly matches role requirements. College tier and aptitude gave strong bonus points.",
    aiFactors: [
      { label: "Aptitude & Reasoning", score: 32, max: 35, color: "bg-blue-500",    icon: <Brain size={12}/>,         note: "Excellent — top 10%" },
      { label: "Coding Assessment",    score: 27, max: 30, color: "bg-emerald-500", icon: <Code2 size={12}/>,         note: "All 3 problems solved cleanly" },
      { label: "College Tier",         score: 18, max: 20, color: "bg-violet-500",  icon: <GraduationCap size={12}/>, note: "IIT Bombay — Premier" },
      { label: "Academic Record",      score: 9,  max: 10, color: "bg-amber-500",   icon: <BarChart3 size={12}/>,     note: "Strong academic performance" },
      { label: "Behavioural Fit",      score: 2,  max: 5,  color: "bg-rose-400",    icon: <MessageSquare size={12}/>, note: "Room for improvement" },
    ],
    aiTip: "Great technical profile. Focus on improving behavioral answers (STAR method) to maximize your interview success.",
  },
  {
    id: 4, company: "Wipro", role: "Data Analyst", status: "REJECTED",
    date: "Jun 10", aiScore: 54, ctc: "₹6 LPA", tier: "Mass",
    aiVerdict: "Not Selected — Below Threshold (75)",
    aiSummary: "Score fell below the 75-point threshold. Primary gap was in domain skills (SQL, Statistics) and coding assessment. Strong academic record was a positive factor.",
    aiFactors: [
      { label: "Aptitude & Reasoning", score: 18, max: 35, color: "bg-rose-500",    icon: <Brain size={12}/>,         note: "Below average — key gap area" },
      { label: "Coding Assessment",    score: 12, max: 30, color: "bg-rose-500",    icon: <Code2 size={12}/>,         note: "0/3 problems solved" },
      { label: "College Tier",         score: 16, max: 20, color: "bg-violet-500",  icon: <GraduationCap size={12}/>, note: "IIT Bombay — positive factor" },
      { label: "Academic Record",      score: 6,  max: 10, color: "bg-amber-500",   icon: <BarChart3 size={12}/>,     note: "CGPA 8.4 — Good" },
      { label: "Behavioural Fit",      score: 2,  max: 5,  color: "bg-gray-400",    icon: <MessageSquare size={12}/>, note: "Neutral — no strong signals" },
    ],
    aiTip: "For Data Analyst roles: advance your SQL to intermediate level + learn Python Pandas. This would significantly raise your match score for similar roles.",
  },
];

const STATUS_CONFIG: Record<AppStatus, { label: string; color: string; bg: string; border: string; dot: string }> = {
  SHORTLISTED: { label: "Shortlisted",  color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-100", dot: "bg-emerald-500" },
  PENDING:     { label: "Under Review", color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-100",   dot: "bg-amber-400" },
  REJECTED:    { label: "Not Selected", color: "text-rose-600",    bg: "bg-rose-50",    border: "border-rose-100",    dot: "bg-rose-500" },
  INTERVIEW:   { label: "Interview",    color: "text-blue-700",    bg: "bg-blue-50",    border: "border-blue-100",    dot: "bg-blue-500" },
  OFFERED:     { label: "Offer Made",   color: "text-violet-700",  bg: "bg-violet-50",  border: "border-violet-100",  dot: "bg-violet-500" },
};

function scoreColor(s: number) {
  return s >= 80 ? "text-emerald-600" : s >= 65 ? "text-amber-600" : "text-rose-500";
}

function AIReasoningPanel({ app }: { app: Application }) {
  const verdictColor =
    app.status === "SHORTLISTED" || app.status === "OFFERED" ? "border-emerald-200 bg-emerald-50 text-emerald-700" :
    app.status === "PENDING" ? "border-amber-200 bg-amber-50 text-amber-700" :
    "border-rose-200 bg-rose-50 text-rose-600";

  return (
    <div className="mt-2 rounded-xl border border-gray-100 bg-gray-50/60 overflow-hidden">
      <div className={cn("flex items-center gap-2 px-4 py-2.5 border-b text-xs font-bold", verdictColor)}>
        <Brain size={12} />
        <span>{app.aiVerdict}</span>
        <span className="ml-auto tabular-nums">AI Score: {app.aiScore}/100</span>
      </div>
      <div className="p-4 space-y-4">
        {/* Summary */}
        <div className="flex items-start gap-2">
          <Sparkles size={12} className="text-violet-500 mt-0.5 shrink-0" />
          <p className="text-xs text-gray-600 leading-relaxed">{app.aiSummary}</p>
        </div>

        {/* Factor bars */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Score Breakdown</p>
          <div className="space-y-2.5">
            {app.aiFactors.map((f) => (
              <div key={f.label}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-400">{f.icon}</span>
                    <span className="text-xs text-gray-700 font-medium">{f.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-gray-400 italic hidden sm:inline">{f.note}</span>
                    <span className="text-xs font-bold text-gray-600 tabular-nums">{f.score}/{f.max}</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden">
                  <div className={cn("h-full rounded-full transition-all duration-700", f.color)}
                    style={{ width: `${Math.min(100, (f.score / f.max) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Tip */}
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-violet-50 border border-violet-100">
          <Lightbulb size={13} className="text-violet-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-[10px] font-bold text-violet-600 uppercase tracking-wide mb-0.5">AI Recommendation</p>
            <p className="text-xs text-gray-600 leading-relaxed">{app.aiTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ApplicationsPage() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [filter, setFilter] = useState<"All" | AppStatus>("All");

  const filtered = filter === "All" ? APPLICATIONS : APPLICATIONS.filter(a => a.status === filter);
  const counts = {
    All: APPLICATIONS.length,
    SHORTLISTED: APPLICATIONS.filter(a => a.status === "SHORTLISTED").length,
    PENDING: APPLICATIONS.filter(a => a.status === "PENDING").length,
    REJECTED: APPLICATIONS.filter(a => a.status === "REJECTED").length,
  };

  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center">
              <FileText size={16} className="text-violet-600" />
            </div>
            My Applications
          </h1>
          <p className="text-sm text-gray-500 mt-1 ml-0.5">
            {APPLICATIONS.length} applications · Click any row to see AI reasoning
          </p>
        </div>
        <Link href="/candidate/jobs"
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md shadow-violet-200 transition-all">
          Browse More <ArrowRight size={12} />
        </Link>
      </div>

      {/* Stats + Filter */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { key: "All",         label: "Total",       color: "text-gray-700",    activeBg: "bg-white border-gray-300 shadow-sm" },
          { key: "SHORTLISTED", label: "Shortlisted", color: "text-emerald-700", activeBg: "bg-emerald-50 border-emerald-200" },
          { key: "PENDING",     label: "Pending",     color: "text-amber-700",   activeBg: "bg-amber-50 border-amber-200" },
          { key: "REJECTED",    label: "Rejected",    color: "text-rose-600",    activeBg: "bg-rose-50 border-rose-200" },
        ].map(s => (
          <button key={s.key} onClick={() => setFilter(s.key as any)}
            className={cn("p-3 rounded-xl border text-center transition-all",
              filter === s.key ? s.activeBg : "bg-white border-gray-100 hover:border-gray-200"
            )}>
            <p className={cn("text-xl font-bold", filter === s.key ? s.color : "text-gray-600")}>
              {counts[s.key as keyof typeof counts] ?? 0}
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium">{s.label}</p>
          </button>
        ))}
      </div>

      {/* Application cards */}
      <div className="space-y-3">
        {filtered.map((app) => {
          const status = STATUS_CONFIG[app.status];
          const isOpen = expanded === app.id;
          return (
            <div key={app.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <button
                onClick={() => setExpanded(isOpen ? null : app.id)}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50/60 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center shrink-0 border border-violet-100">
                  <Building2 size={17} className="text-violet-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-800">{app.company}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{app.role} · {app.ctc} · Applied {app.date}</p>
                </div>
                {/* AI score */}
                <div className="hidden sm:flex flex-col items-center shrink-0 mr-2">
                  <div className="flex items-center gap-1">
                    <Brain size={10} className="text-violet-400" />
                    <span className={cn("text-sm font-black tabular-nums", scoreColor(app.aiScore))}>{app.aiScore}</span>
                  </div>
                  <span className="text-[9px] text-gray-400">AI Score</span>
                </div>
                {/* Status */}
                <span className={cn(
                  "hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border shrink-0",
                  status.bg, status.color, status.border
                )}>
                  <span className={cn("w-1.5 h-1.5 rounded-full", status.dot)} />
                  {status.label}
                </span>
                {/* Expand */}
                <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-all ml-1",
                  isOpen ? "bg-violet-100 text-violet-600" : "bg-gray-100 text-gray-400")}>
                  <ChevronDown size={14} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5">
                  <AIReasoningPanel app={app} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom info */}
      <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 flex items-center gap-3">
        <AlertCircle size={15} className="text-blue-500 shrink-0" />
        <p className="text-xs text-gray-600 flex-1">
          <span className="font-semibold">How AI scores work:</span> Scored across 5 factors totalling 100 pts. Score ≥ 80 = auto-shortlisted. Below 80 = manual review by recruiter.
        </p>
        <Link href="/candidate/mentor" className="shrink-0 text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1">
          Improve <ArrowRight size={11} />
        </Link>
      </div>
    </div>
  );
}
