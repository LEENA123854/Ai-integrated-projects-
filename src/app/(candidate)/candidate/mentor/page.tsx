"use client";

/**
 * /candidate/mentor — AI Career Mentor
 * Personalized career roadmap, skill gap analysis, weekly action plan,
 * trajectory prediction, and peer comparison — all AI-driven (simulated).
 */

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Sparkles, Target, TrendingUp, BookOpen, CheckCircle2,
  Clock, ChevronRight, Award, Zap, Brain, BarChart3,
  Star, ArrowRight, Lightbulb, Users, Shield, Code2,
  Database, Cloud, GitBranch, Layers, AlertCircle,
} from "lucide-react";

// ── Types ────────────────────────────────────────────────────────────────────
type Role = "sde" | "data" | "pm" | "devops";

// ── Data ─────────────────────────────────────────────────────────────────────
const PROFILE = {
  name: "Arjun Sharma",
  college: "IIT Bombay",
  cgpa: 8.4,
  aiScore: 78,
  skills: ["Python", "React", "SQL", "Git", "DSA (Basic)"],
  completedCourses: 3,
  weeklyHours: 6,
};

const ROLES: { id: Role; label: string; emoji: string; desc: string; matchPct: number }[] = [
  { id: "sde",    label: "Software Engineer",  emoji: "💻", desc: "Full-stack & backend dev roles", matchPct: 82 },
  { id: "data",   label: "Data Analyst",       emoji: "📊", desc: "Analytics, SQL, BI tools",       matchPct: 71 },
  { id: "pm",     label: "Product Manager",    emoji: "🚀", desc: "Strategy, roadmap, metrics",      matchPct: 58 },
  { id: "devops", label: "DevOps Engineer",    emoji: "⚙️", desc: "CI/CD, cloud infra, Linux",      matchPct: 44 },
];

const SKILL_GAPS: Record<Role, { skill: string; icon: React.ReactNode; have: number; need: number; priority: "high" | "medium" | "low" }[]> = {
  sde: [
    { skill: "System Design",     icon: <Layers size={14}/>,    have: 30, need: 85, priority: "high" },
    { skill: "Data Structures",   icon: <Code2 size={14}/>,     have: 55, need: 90, priority: "high" },
    { skill: "Cloud (AWS/GCP)",   icon: <Cloud size={14}/>,     have: 20, need: 70, priority: "medium" },
    { skill: "DevOps / CI-CD",    icon: <GitBranch size={14}/>, have: 15, need: 50, priority: "medium" },
    { skill: "TypeScript",        icon: <Code2 size={14}/>,     have: 60, need: 80, priority: "low" },
  ],
  data: [
    { skill: "Advanced SQL",      icon: <Database size={14}/>,  have: 45, need: 90, priority: "high" },
    { skill: "Python (Pandas)",   icon: <Code2 size={14}/>,     have: 55, need: 85, priority: "high" },
    { skill: "Statistics",        icon: <BarChart3 size={14}/>, have: 40, need: 80, priority: "medium" },
    { skill: "Power BI / Tableau",icon: <BarChart3 size={14}/>, have: 20, need: 70, priority: "medium" },
    { skill: "Machine Learning",  icon: <Brain size={14}/>,     have: 30, need: 60, priority: "low" },
  ],
  pm: [
    { skill: "Product Thinking",  icon: <Lightbulb size={14}/>, have: 35, need: 90, priority: "high" },
    { skill: "Data Analysis",     icon: <BarChart3 size={14}/>, have: 45, need: 80, priority: "high" },
    { skill: "User Research",     icon: <Users size={14}/>,     have: 20, need: 75, priority: "high" },
    { skill: "Roadmapping",       icon: <Target size={14}/>,    have: 25, need: 70, priority: "medium" },
    { skill: "A/B Testing",       icon: <BarChart3 size={14}/>, have: 15, need: 65, priority: "low" },
  ],
  devops: [
    { skill: "Linux / Shell",     icon: <Code2 size={14}/>,     have: 30, need: 90, priority: "high" },
    { skill: "Docker / K8s",      icon: <Layers size={14}/>,    have: 10, need: 85, priority: "high" },
    { skill: "AWS / GCP",         icon: <Cloud size={14}/>,     have: 20, need: 80, priority: "high" },
    { skill: "CI/CD Pipelines",   icon: <GitBranch size={14}/>, have: 15, need: 75, priority: "medium" },
    { skill: "Networking",        icon: <Shield size={14}/>,    have: 25, need: 70, priority: "medium" },
  ],
};

const WEEKLY_ACTIONS: Record<Role, { task: string; time: string; type: string; done: boolean }[]> = {
  sde: [
    { task: "Solve 2 LeetCode medium problems (Trees/Graphs)", time: "2h", type: "DSA",    done: true  },
    { task: "Watch System Design: URL Shortener walkthrough",  time: "1h", type: "Design", done: true  },
    { task: "Build a REST API project with Node.js + Prisma",  time: "3h", type: "Code",   done: false },
    { task: "Read: AWS EC2 + S3 fundamentals",                 time: "1h", type: "Cloud",  done: false },
    { task: "Mock interview: 1 behavioral + 1 technical",      time: "1h", type: "Prep",   done: false },
  ],
  data: [
    { task: "Complete 5 advanced SQL challenges on HackerRank", time: "1.5h", type: "SQL",    done: true  },
    { task: "Pandas: data cleaning on Kaggle dataset",          time: "2h",   type: "Python", done: false },
    { task: "Watch: Statistics for Data Science (Crash Course)",time: "1h",   type: "Stats",  done: false },
    { task: "Build a Tableau dashboard with sample data",       time: "2h",   type: "BI",     done: false },
    { task: "Read 2 case studies from Airbnb/Uber data blog",   time: "1h",   type: "Case",   done: false },
  ],
  pm: [
    { task: "Read Inspired by Marty Cagan (Ch. 5–8)",         time: "1.5h", type: "Read",    done: true  },
    { task: "Practice product teardown: Swiggy onboarding",   time: "1h",   type: "Product", done: false },
    { task: "Write a 1-page PRD for a feature you use daily", time: "2h",   type: "PRD",     done: false },
    { task: "Complete Google Analytics free course",           time: "1.5h", type: "Data",    done: false },
    { task: "Mock PM interview: 1 product sense Q",           time: "1h",   type: "Prep",    done: false },
  ],
  devops: [
    { task: "Complete Linux basics module on TechWorld With Nana", time: "2h",   type: "Linux",  done: false },
    { task: "Setup Docker: run a containerized Node app",          time: "2h",   type: "Docker", done: false },
    { task: "AWS Free Tier: launch EC2 + deploy a simple app",    time: "2h",   type: "Cloud",  done: false },
    { task: "Read: What is CI/CD and why it matters",             time: "1h",   type: "Concept",done: false },
    { task: "Watch: Kubernetes in 10 minutes",                    time: "0.5h", type: "K8s",    done: false },
  ],
};

const COURSES: Record<Role, { name: string; platform: string; duration: string; free: boolean; rating: number }[]> = {
  sde: [
    { name: "Striver's A2Z DSA Course",            platform: "TakeUForward", duration: "8 weeks", free: true,  rating: 4.9 },
    { name: "System Design — Grokking",            platform: "Educative",    duration: "4 weeks", free: false, rating: 4.8 },
    { name: "AWS Solutions Architect Associate",   platform: "AWS Training", duration: "6 weeks", free: true,  rating: 4.7 },
  ],
  data: [
    { name: "SQL for Analytics — Mode Analytics",  platform: "Mode",         duration: "3 weeks", free: true,  rating: 4.8 },
    { name: "Python for Data Science",             platform: "Coursera",     duration: "5 weeks", free: false, rating: 4.7 },
    { name: "Statistics for Data Science",         platform: "edX",          duration: "4 weeks", free: true,  rating: 4.6 },
  ],
  pm: [
    { name: "Product Management Fundamentals",     platform: "Coursera",     duration: "6 weeks", free: false, rating: 4.8 },
    { name: "Google UX Design Certificate",        platform: "Google",       duration: "7 weeks", free: false, rating: 4.7 },
    { name: "Metrics for Product Managers",        platform: "Reforge",      duration: "3 weeks", free: false, rating: 4.9 },
  ],
  devops: [
    { name: "DevOps Bootcamp — TechWorld Nana",   platform: "Udemy",        duration: "10 weeks",free: false, rating: 4.9 },
    { name: "Docker & Kubernetes Complete Guide",  platform: "Udemy",        duration: "6 weeks", free: false, rating: 4.8 },
    { name: "AWS Cloud Practitioner",              platform: "AWS Training", duration: "4 weeks", free: true,  rating: 4.7 },
  ],
};

const TRAJECTORY: Record<Role, { month: string; milestone: string; reachable: boolean }[]> = {
  sde: [
    { month: "Month 1", milestone: "Complete DSA Level 1–2 (Arrays, Strings, LinkedList)", reachable: true  },
    { month: "Month 2", milestone: "Build 2 full-stack projects (Node.js + React)",         reachable: true  },
    { month: "Month 3", milestone: "System Design basics + mock interviews (×5)",           reachable: true  },
    { month: "Month 4", milestone: "Apply to Dream tier companies (Google, Microsoft)",     reachable: true  },
    { month: "Month 5", milestone: "Offer received — negotiate CTC 🎉",                    reachable: false },
  ],
  data: [
    { month: "Month 1", milestone: "Advanced SQL + Python for data (Pandas, NumPy)",        reachable: true  },
    { month: "Month 2", milestone: "Statistics + A/B testing fundamentals",                 reachable: true  },
    { month: "Month 3", milestone: "Build 2 portfolio projects with real datasets",         reachable: true  },
    { month: "Month 4", milestone: "Apply to analytics roles at Flipkart, Swiggy, Meesho", reachable: true  },
    { month: "Month 5", milestone: "Offer as Data Analyst ₹8–15 LPA 🎉",                   reachable: false },
  ],
  pm: [
    { month: "Month 1", milestone: "Product fundamentals + 10 product teardowns",           reachable: true  },
    { month: "Month 2", milestone: "Write 5 PRDs + learn metrics & A/B testing",            reachable: true  },
    { month: "Month 3", milestone: "Mock PM interviews with feedback",                      reachable: true  },
    { month: "Month 4", milestone: "Apply to APM programs (Google, Microsoft, Swiggy)",     reachable: true  },
    { month: "Month 5", milestone: "APM role / internship secured 🎉",                     reachable: false },
  ],
  devops: [
    { month: "Month 1", milestone: "Linux + Shell scripting + Git fundamentals",            reachable: true  },
    { month: "Month 2", milestone: "Docker + Kubernetes basics (hands-on labs)",            reachable: true  },
    { month: "Month 3", milestone: "AWS/GCP fundamentals + CI/CD pipeline setup",          reachable: true  },
    { month: "Month 4", milestone: "Build full DevOps pipeline project for portfolio",      reachable: true  },
    { month: "Month 5", milestone: "DevOps Engineer offer — infra scale 🎉",               reachable: false },
  ],
};

const PRIORITY_CONFIG = {
  high:   { label: "Critical Gap", color: "text-rose-600",   bg: "bg-rose-50 border-rose-100" },
  medium: { label: "Should Learn", color: "text-amber-600",  bg: "bg-amber-50 border-amber-100" },
  low:    { label: "Nice to Have", color: "text-emerald-600",bg: "bg-emerald-50 border-emerald-100" },
};

const TYPE_COLORS: Record<string, string> = {
  DSA: "bg-blue-100 text-blue-700", Design: "bg-purple-100 text-purple-700",
  Code: "bg-emerald-100 text-emerald-700", Cloud: "bg-sky-100 text-sky-700",
  Prep: "bg-rose-100 text-rose-700", SQL: "bg-amber-100 text-amber-700",
  Python: "bg-green-100 text-green-700", Stats: "bg-indigo-100 text-indigo-700",
  BI: "bg-orange-100 text-orange-700", Case: "bg-gray-100 text-gray-600",
  Read: "bg-violet-100 text-violet-700", Product: "bg-fuchsia-100 text-fuchsia-700",
  PRD: "bg-pink-100 text-pink-700", Data: "bg-cyan-100 text-cyan-700",
  Linux: "bg-slate-100 text-slate-700", Docker: "bg-blue-100 text-blue-700",
  K8s: "bg-blue-100 text-blue-700", Concept: "bg-gray-100 text-gray-600",
};

// ── Component ─────────────────────────────────────────────────────────────────
export default function CareerMentorPage() {
  const [activeRole, setActiveRole] = useState<Role>("sde");
  const [doneActions, setDoneActions] = useState<Set<number>>(new Set([0, 1]));

  const gaps = SKILL_GAPS[activeRole];
  const actions = WEEKLY_ACTIONS[activeRole];
  const courses = COURSES[activeRole];
  const trajectory = TRAJECTORY[activeRole];
  const role = ROLES.find(r => r.id === activeRole)!;

  const doneCount = doneActions.size;
  const totalActions = actions.length;

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-7">

      {/* ── Hero header ────────────────────────────────────────────────── */}
      <div
        className="relative rounded-2xl p-7 text-white overflow-hidden"
        style={{ background: "linear-gradient(135deg,#7c3aed,#6d28d9 40%,#4f46e5)" }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
        <div className="absolute -bottom-8 -right-8 w-48 h-48 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, white, transparent)" }} />
        <div className="relative flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-bold uppercase tracking-wide mb-3">
              <Brain size={11} /> AI Career Mentor
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold tracking-tight mb-1.5">
              Your Personalized Career Roadmap
            </h1>
            <p className="text-white/65 text-sm max-w-lg">
              AI-analyzed based on your profile, skills, and market demand. Updated weekly.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="text-center">
              <p className="text-3xl font-black">{PROFILE.aiScore}</p>
              <p className="text-white/60 text-[11px] mt-0.5">AI Score</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <p className="text-3xl font-black">{role.matchPct}%</p>
              <p className="text-white/60 text-[11px] mt-0.5">Role Match</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Target Role Selector ────────────────────────────────────────── */}
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
          Choose Target Role
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {ROLES.map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveRole(r.id)}
              className={cn(
                "flex flex-col items-start gap-2 p-4 rounded-2xl border text-left transition-all duration-200",
                activeRole === r.id
                  ? "bg-violet-50 border-violet-200 shadow-md shadow-violet-100"
                  : "bg-white border-gray-100 hover:border-violet-200 hover:bg-violet-50/30 hover:shadow-sm"
              )}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-2xl">{r.emoji}</span>
                <span className={cn(
                  "text-xs font-bold px-2 py-0.5 rounded-full",
                  r.matchPct >= 75 ? "bg-emerald-100 text-emerald-700" :
                  r.matchPct >= 55 ? "bg-amber-100 text-amber-700" :
                  "bg-gray-100 text-gray-500"
                )}>
                  {r.matchPct}%
                </span>
              </div>
              <div>
                <p className={cn("text-sm font-bold", activeRole === r.id ? "text-violet-700" : "text-gray-800")}>{r.label}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{r.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Main grid ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* ── Skill Gap Analysis ── */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center">
                <Target size={14} className="text-rose-500" />
              </div>
              <h2 className="text-sm font-bold text-gray-800">Skill Gap Analysis</h2>
            </div>
            <span className="text-xs text-gray-400 font-medium">vs. {role.label} requirements</span>
          </div>
          <div className="p-5 space-y-4">
            {gaps.map((g) => {
              const gapPct = g.need - g.have;
              const pConfig = PRIORITY_CONFIG[g.priority];
              return (
                <div key={g.skill}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400">{g.icon}</span>
                      <span className="text-sm font-semibold text-gray-700">{g.skill}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border", pConfig.bg, pConfig.color)}>
                        {pConfig.label}
                      </span>
                      <span className="text-xs font-bold text-gray-500 tabular-nums w-16 text-right">
                        {g.have}% → {g.need}%
                      </span>
                    </div>
                  </div>
                  {/* Double bar */}
                  <div className="relative h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-violet-500 to-violet-400 transition-all duration-700"
                      style={{ width: `${g.have}%` }}
                    />
                    <div
                      className="absolute top-0 h-full rounded-full border-2 border-white"
                      style={{ left: `${g.have}%`, width: `${gapPct}%`, background: "repeating-linear-gradient(90deg, #fca5a5 0px, #fca5a5 4px, transparent 4px, transparent 8px)" }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[10px] text-violet-600 font-medium">Current: {g.have}%</span>
                    <span className="text-[10px] text-rose-500 font-medium">Gap: {gapPct}% to close</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Career Trajectory ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-violet-50 flex items-center justify-center">
              <TrendingUp size={14} className="text-violet-500" />
            </div>
            <h2 className="text-sm font-bold text-gray-800">5-Month Trajectory</h2>
          </div>
          <div className="p-5">
            <div className="space-y-4">
              {trajectory.map((t, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold",
                      i <= 3 ? "bg-violet-100 text-violet-700" : "bg-gray-100 text-gray-400"
                    )}>
                      {i + 1}
                    </div>
                    {i < trajectory.length - 1 && (
                      <div className={cn("w-0.5 flex-1 mt-1 mb-1 min-h-[16px]", i <= 2 ? "bg-violet-200" : "bg-gray-100")} />
                    )}
                  </div>
                  <div className="flex-1 pb-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-0.5">{t.month}</p>
                    <p className={cn("text-xs leading-snug", i === trajectory.length - 1 ? "text-emerald-600 font-semibold" : "text-gray-600")}>
                      {t.milestone}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-xl bg-violet-50 border border-violet-100">
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles size={11} className="text-violet-500" />
                <span className="text-[10px] font-bold text-violet-600 uppercase tracking-wide">AI Prediction</span>
              </div>
              <p className="text-xs text-gray-600">At your current pace, you have a <span className="font-bold text-violet-700">{role.matchPct}% chance</span> of landing a {role.label} role within 5 months.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Weekly Action Plan + Courses ─────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Weekly Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center">
                <Zap size={14} className="text-amber-500" />
              </div>
              <h2 className="text-sm font-bold text-gray-800">This Week&apos;s Focus</h2>
            </div>
            <span className="text-xs font-semibold text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full border border-violet-100">
              {doneCount}/{totalActions} done
            </span>
          </div>
          {/* Progress bar */}
          <div className="h-1 bg-gray-100">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${(doneCount / totalActions) * 100}%` }}
            />
          </div>
          <div className="p-4 space-y-2">
            {actions.map((a, i) => {
              const isDone = doneActions.has(i);
              return (
                <button
                  key={i}
                  onClick={() => {
                    setDoneActions(prev => {
                      const next = new Set(prev);
                      isDone ? next.delete(i) : next.add(i);
                      return next;
                    });
                  }}
                  className={cn(
                    "w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all",
                    isDone ? "bg-emerald-50 border-emerald-100" : "bg-gray-50/50 border-gray-100 hover:border-violet-200 hover:bg-violet-50/30"
                  )}
                >
                  <div className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-all",
                    isDone ? "bg-emerald-500" : "border-2 border-gray-300"
                  )}>
                    {isDone && <CheckCircle2 size={12} className="text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn("text-xs font-semibold leading-snug", isDone ? "text-emerald-700 line-through opacity-70" : "text-gray-700")}>
                      {a.task}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn("text-[9px] px-1.5 py-0.5 rounded font-bold", TYPE_COLORS[a.type] || "bg-gray-100 text-gray-600")}>
                        {a.type}
                      </span>
                      <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                        <Clock size={9} /> {a.time}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recommended Courses */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                <BookOpen size={14} className="text-blue-500" />
              </div>
              <h2 className="text-sm font-bold text-gray-800">Recommended Courses</h2>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">AI Curated</span>
          </div>
          <div className="p-4 space-y-3">
            {courses.map((c, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-violet-200 hover:bg-violet-50/20 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center shrink-0 border border-violet-100">
                  <BookOpen size={16} className="text-violet-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-800 truncate">{c.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-gray-400">{c.platform}</span>
                    <span className="text-gray-200">·</span>
                    <span className="text-[10px] text-gray-400">{c.duration}</span>
                    <span className="text-gray-200">·</span>
                    <span className="flex items-center gap-0.5 text-[10px] text-amber-500 font-semibold">
                      <Star size={9} /> {c.rating}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  {c.free
                    ? <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">FREE</span>
                    : <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">PAID</span>
                  }
                  <ArrowRight size={12} className="text-gray-300 group-hover:text-violet-500 transition-colors" />
                </div>
              </div>
            ))}
          </div>
          {/* Peer comparison */}
          <div className="mx-4 mb-4 p-3 rounded-xl bg-gray-50 border border-gray-100">
            <div className="flex items-center gap-1.5 mb-2">
              <Users size={11} className="text-gray-400" />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">Anonymous Peer Comparison</span>
            </div>
            <div className="space-y-1.5">
              {[
                { label: "Your AI Score",    you: 78, avg: 71 },
                { label: "Courses done",     you: 3,  avg: 4  },
                { label: "Mock interviews",  you: 6,  avg: 5  },
              ].map((p) => (
                <div key={p.label} className="flex items-center gap-2 text-[10px]">
                  <span className="text-gray-500 w-28 shrink-0">{p.label}</span>
                  <span className={cn("font-bold", p.you >= p.avg ? "text-emerald-600" : "text-rose-500")}>
                    {p.you}
                  </span>
                  <span className="text-gray-300">vs</span>
                  <span className="text-gray-400">{p.avg} (peers)</span>
                  {p.you >= p.avg
                    ? <span className="text-emerald-500 ml-auto">↑ Above avg</span>
                    : <span className="text-rose-400 ml-auto">↓ Below avg</span>
                  }
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom AI Insight ─────────────────────────────────────────────── */}
      <div className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-indigo-50 p-5 flex items-start gap-4 shadow-sm">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-violet-200 mt-0.5">
          <Lightbulb size={18} className="text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-bold text-gray-800">AI Mentor Insight</h3>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 border border-violet-200">PERSONALIZED</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            Based on your profile, your biggest lever is <span className="font-semibold text-violet-700">System Design + DSA</span>.
            Candidates who closed this gap in 60 days increased their shortlist rate by <span className="font-semibold text-emerald-600">3×</span>.
            Focus 70% of study time here before branching to cloud skills.
          </p>
        </div>
        <button className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-md shadow-violet-200 transition-all hover:scale-105">
          Start Plan <ArrowRight size={12} />
        </button>
      </div>

    </div>
  );
}
