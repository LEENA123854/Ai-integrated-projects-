"use client";

/**
 * /ai/agents — Multi-Agent AI Architecture Control Center
 * Visual overview of all AI agents running in CPAS.
 */

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Bot, Cpu, Activity, CheckCircle2, AlertCircle, Clock,
  Zap, Brain, FileSearch, Shield, MessageSquare, TrendingUp,
  RefreshCw, Eye, ChevronDown, BarChart3, Sparkles, Play, Pause,
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────
type AgentStatus = "running" | "idle" | "error" | "paused";

interface AgentLog { time: string; event: string; level: "info" | "warn" | "success" | "error" }
interface Agent {
  id: string; name: string; description: string;
  status: AgentStatus; icon: React.ReactNode; color: string; bg: string; border: string;
  lastRun: string; decisionsToday: number; confidence: number; version: string;
  uptime: string; tags: string[];
  recentLogs: AgentLog[];
  stats: { label: string; value: string }[];
}

const AGENTS: Agent[] = [
  {
    id: "shortlisting", name: "Shortlisting Agent", version: "v2.1",
    description: "Scores candidates across 5 dimensions and auto-shortlists those with score ≥ 80. Runs after every assessment submission.",
    status: "running", icon: <Sparkles size={18}/>, color: "text-indigo-400",
    bg: "bg-indigo-500/10", border: "border-indigo-500/25",
    lastRun: "2 min ago", decisionsToday: 34, confidence: 91, uptime: "99.8%",
    tags: ["Core", "Auto-Decision", "Real-time"],
    stats: [
      { label: "Processed Today",  value: "89 candidates" },
      { label: "Auto-Shortlisted", value: "34 (38.2%)" },
      { label: "Avg Score",        value: "72.4/100" },
      { label: "Threshold",        value: "80/100" },
    ],
    recentLogs: [
      { time: "21:47:12", event: "Candidate Rohan Mehta scored 94 → AUTO_SHORTLISTED", level: "success" },
      { time: "21:45:03", event: "Candidate Ananya Roy scored 61 → PENDING_REVIEW",    level: "warn" },
      { time: "21:43:50", event: "Candidate Priya Sharma scored 91 → AUTO_SHORTLISTED", level: "success" },
      { time: "21:40:22", event: "Batch processed: 12 candidates from BITS Pilani",    level: "info" },
    ],
  },
  {
    id: "resume-parser", name: "Resume Parser Agent", version: "v1.8",
    description: "Extracts skills, projects, education, and work experience from uploaded resumes using NLP. Populates structured candidate profiles.",
    status: "running", icon: <FileSearch size={18}/>, color: "text-emerald-400",
    bg: "bg-emerald-500/10", border: "border-emerald-500/25",
    lastRun: "8 min ago", decisionsToday: 127, confidence: 88, uptime: "99.2%",
    tags: ["NLP", "Extraction", "Async"],
    stats: [
      { label: "Resumes Parsed",   value: "127 today" },
      { label: "Avg Parse Time",   value: "1.2 seconds" },
      { label: "Skills Extracted", value: "4.7 avg/resume" },
      { label: "Accuracy",         value: "94.3%" },
    ],
    recentLogs: [
      { time: "21:39:11", event: "Parsed resume: arjun_sharma_iitb.pdf → 6 skills found", level: "success" },
      { time: "21:37:54", event: "Low-confidence parse on resume_scan_poor_quality.pdf",   level: "warn" },
      { time: "21:35:10", event: "Batch complete: 18 resumes from Infosys drive",          level: "success" },
      { time: "21:33:02", event: "NER model loaded — entities: SKILL, ORG, DATE",          level: "info" },
    ],
  },
  {
    id: "interview-scorer", name: "Interview Scoring Agent", version: "v1.5",
    description: "Analyzes mock interview sessions — evaluates communication clarity, technical accuracy, confidence, and STAR structure.",
    status: "idle", icon: <MessageSquare size={18}/>, color: "text-violet-400",
    bg: "bg-violet-500/10", border: "border-violet-500/25",
    lastRun: "1 hour ago", decisionsToday: 12, confidence: 85, uptime: "97.1%",
    tags: ["NLP", "Scoring", "Voice"],
    stats: [
      { label: "Sessions Scored",  value: "12 today" },
      { label: "Avg Score",        value: "74.2/100" },
      { label: "Avg Feedback Time","value": "8.4 seconds" },
      { label: "Topics Covered",   value: "DSA, HR, SD" },
    ],
    recentLogs: [
      { time: "20:52:44", event: "Session scored: Arjun Sharma · STAR score: 78/100",    level: "success" },
      { time: "20:50:01", event: "Voice clarity low for session_2847 — flagged for manual review", level: "warn" },
      { time: "20:48:22", event: "Feedback generated: 3 improvement areas identified",   level: "info" },
      { time: "20:45:11", event: "Session started: Technical round — System Design",     level: "info" },
    ],
  },
  {
    id: "bias-detector", name: "Bias Detector Agent", version: "v1.3",
    description: "Continuously monitors shortlisting decisions for demographic bias across gender, college tier, and region. Triggers alerts if deviation exceeds thresholds.",
    status: "running", icon: <Shield size={18}/>, color: "text-amber-400",
    bg: "bg-amber-500/10", border: "border-amber-500/25",
    lastRun: "15 min ago", decisionsToday: 4, confidence: 94, uptime: "100%",
    tags: ["Fairness", "Monitor", "Audit"],
    stats: [
      { label: "Bias Score",       value: "92/100 (Fair)" },
      { label: "Gender Parity",    value: "51% / 49%" },
      { label: "Alerts Raised",    value: "1 (regional)" },
      { label: "College Diversity","value": "34/41/25%" },
    ],
    recentLogs: [
      { time: "21:30:00", event: "⚠️ Regional skew detected: 67% candidates from MH/KA", level: "warn" },
      { time: "21:15:00", event: "Gender parity check passed: 51/49 ratio — OK",          level: "success" },
      { time: "21:00:00", event: "Hourly audit complete — no critical flags",              level: "info" },
      { time: "20:45:00", event: "College tier distribution within tolerance",             level: "info" },
    ],
  },
  {
    id: "career-advisor", name: "Career Advisor Agent", version: "v1.0",
    description: "Generates personalized career roadmaps, skill gap analysis, and course recommendations for each candidate based on their profile and target role.",
    status: "paused", icon: <Brain size={18}/>, color: "text-rose-400",
    bg: "bg-rose-500/10", border: "border-rose-500/25",
    lastRun: "3 hours ago", decisionsToday: 47, confidence: 82, uptime: "95.4%",
    tags: ["Recommendation", "Async", "ML"],
    stats: [
      { label: "Roadmaps Generated", value: "47 today" },
      { label: "Avg Courses Rec'd",  value: "3.2/candidate" },
      { label: "Skill Gaps Found",   value: "5.1 avg/candidate" },
      { label: "Model Accuracy",     value: "84.1%" },
    ],
    recentLogs: [
      { time: "18:47:22", event: "Roadmap generated for Arjun Sharma → SDE track",     level: "success" },
      { time: "18:45:10", event: "⚠️ Rate limit reached — paused for 3 hours",          level: "error" },
      { time: "18:40:03", event: "Batch complete: 12 roadmaps for Accenture applicants", level: "success" },
      { time: "18:35:44", event: "Skill gap model retrained with 2026 market data",     level: "info" },
    ],
  },
];

const STATUS_CONFIG: Record<AgentStatus, { label: string; color: string; bg: string; dot: string; dotAnimation?: string }> = {
  running: { label: "Running",  color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/25", dot: "bg-emerald-400", dotAnimation: "animate-pulse" },
  idle:    { label: "Idle",     color: "text-slate-400",   bg: "bg-slate-500/10 border-slate-500/25",     dot: "bg-slate-400" },
  error:   { label: "Error",    color: "text-rose-400",    bg: "bg-rose-500/10 border-rose-500/25",       dot: "bg-rose-400" },
  paused:  { label: "Paused",   color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/25",     dot: "bg-amber-400" },
};

const LOG_COLORS: Record<string, string> = {
  success: "text-emerald-400", warn: "text-amber-400", error: "text-rose-400", info: "text-slate-400"
};

// ── System Metrics ─────────────────────────────────────────────────────────────
const SYSTEM_METRICS = [
  { label: "Active Agents",       value: "3/5",    color: "text-indigo-400",  bg: "bg-indigo-500/10 border-indigo-500/25",  icon: <Bot size={16}/> },
  { label: "Decisions Today",     value: "224",    color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/25",icon: <Zap size={16}/> },
  { label: "Avg Confidence",      value: "88%",    color: "text-blue-400",    bg: "bg-blue-500/10 border-blue-500/25",      icon: <BarChart3 size={16}/> },
  { label: "System Uptime",       value: "99.1%",  color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/25",    icon: <Activity size={16}/> },
];

// ── Main Component ─────────────────────────────────────────────────────────────
export default function AIAgentsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [statuses, setStatuses] = useState<Record<string, AgentStatus>>(
    Object.fromEntries(AGENTS.map(a => [a.id, a.status]))
  );

  const toggleAgent = (id: string) => {
    setStatuses(prev => ({
      ...prev,
      [id]: prev[id] === "running" ? "paused" : prev[id] === "idle" ? "running" : prev[id] === "paused" ? "running" : prev[id]
    }));
  };

  return (
    <div className="min-h-full p-6 space-y-6 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-bold mb-3">
            <Cpu size={11} /> Multi-Agent Architecture
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
            <Bot size={22} className="text-indigo-400" />
            AI Agent Control Center
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Monitor, inspect, and control all AI agents running in the CPAS system
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            System Healthy
          </span>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors">
            <RefreshCw size={12} /> Refresh
          </button>
        </div>
      </div>

      {/* ── System Metrics ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SYSTEM_METRICS.map((m) => (
          <div key={m.label} className={cn("rounded-xl p-4 border flex items-center gap-3", m.bg)}>
            <span className={m.color}>{m.icon}</span>
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-wide">{m.label}</p>
              <p className={cn("text-xl font-bold mt-0.5", m.color)}>{m.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Agent Architecture Diagram (simplified) ── */}
      <div className="rounded-xl border border-slate-700/50 bg-slate-900/60 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Eye size={14} className="text-slate-500" />
          <h2 className="text-sm font-semibold text-slate-300">Agent Interaction Flow</h2>
        </div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {[
            { label: "Resume Upload",  color: "bg-slate-700 border-slate-600 text-slate-300", arrow: true },
            { label: "Resume Parser",  color: "bg-emerald-900/40 border-emerald-700/50 text-emerald-300", arrow: true },
            { label: "Shortlisting",   color: "bg-indigo-900/40 border-indigo-700/50 text-indigo-300", arrow: true },
            { label: "Bias Detector",  color: "bg-amber-900/40 border-amber-700/50 text-amber-300", arrow: true },
            { label: "Interview Score",color: "bg-violet-900/40 border-violet-700/50 text-violet-300", arrow: true },
            { label: "Career Advisor", color: "bg-rose-900/40 border-rose-700/50 text-rose-300", arrow: false },
          ].map((node, i) => (
            <div key={node.label} className="flex items-center gap-2">
              <div className={cn("px-3 py-1.5 rounded-lg border text-xs font-semibold", node.color)}>
                {node.label}
              </div>
              {node.arrow && <span className="text-slate-600 text-xs">→</span>}
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] text-slate-600 mt-3">
          Sequential pipeline with parallel Bias Detector monitoring all stages
        </p>
      </div>

      {/* ── Agent Cards ── */}
      <div className="space-y-3">
        {AGENTS.map((agent) => {
          const currentStatus = statuses[agent.id];
          const statusCfg = STATUS_CONFIG[currentStatus];
          const isExpanded = expanded === agent.id;
          const canToggle = currentStatus === "running" || currentStatus === "idle" || currentStatus === "paused";

          return (
            <div key={agent.id}
              className="rounded-xl border border-slate-700/50 bg-slate-900/60 overflow-hidden transition-all hover:border-slate-600/60">

              {/* Main row */}
              <div className="flex items-center gap-4 px-5 py-4">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border", agent.bg, agent.border)}>
                  <span className={agent.color}>{agent.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-white">{agent.name}</p>
                    <span className="text-[9px] text-slate-500 font-mono">{agent.version}</span>
                    {agent.tags.map(t => (
                      <span key={t} className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-400">{t}</span>
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">{agent.description}</p>
                </div>

                {/* Stats */}
                <div className="hidden lg:flex items-center gap-6 shrink-0">
                  <div className="text-center">
                    <p className="text-sm font-bold text-white tabular-nums">{agent.decisionsToday}</p>
                    <p className="text-[10px] text-slate-500">decisions</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-white">{agent.confidence}%</p>
                    <p className="text-[10px] text-slate-500">confidence</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-400">{agent.lastRun}</p>
                    <p className="text-[10px] text-slate-500">last run</p>
                  </div>
                </div>

                {/* Status + controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className={cn("hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border", statusCfg.bg, statusCfg.color)}>
                    <span className={cn("w-1.5 h-1.5 rounded-full", statusCfg.dot, statusCfg.dotAnimation)} />
                    {statusCfg.label}
                  </span>
                  {canToggle && (
                    <button onClick={() => toggleAgent(agent.id)}
                      className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                      title={currentStatus === "running" ? "Pause agent" : "Resume agent"}>
                      {currentStatus === "running" ? <Pause size={12}/> : <Play size={12}/>}
                    </button>
                  )}
                  <button onClick={() => setExpanded(isExpanded ? null : agent.id)}
                    className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200 transition-colors">
                    <ChevronDown size={12} className={cn("transition-transform duration-200", isExpanded && "rotate-180")} />
                  </button>
                </div>
              </div>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="border-t border-slate-700/50 grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Stats */}
                  <div className="p-5 border-r border-slate-700/30">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Statistics</p>
                    <div className="grid grid-cols-2 gap-2">
                      {agent.stats.map((s) => (
                        <div key={s.label} className="p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/40">
                          <p className="text-[10px] text-slate-500">{s.label}</p>
                          <p className="text-xs font-semibold text-white mt-0.5">{s.value}</p>
                        </div>
                      ))}
                    </div>
                    {/* Confidence bar */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] text-slate-500 uppercase tracking-wide">Confidence</span>
                        <span className="text-xs font-bold text-white">{agent.confidence}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-700 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 transition-all"
                          style={{ width: `${agent.confidence}%` }} />
                      </div>
                    </div>
                  </div>

                  {/* Logs */}
                  <div className="p-5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Recent Activity</p>
                    <div className="space-y-2">
                      {agent.recentLogs.map((log, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-[11px]">
                          <span className="text-slate-600 shrink-0 font-mono text-[10px] mt-0.5">{log.time}</span>
                          <span className={LOG_COLORS[log.level]}>{log.event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
