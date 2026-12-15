"use client";

/**
 * /candidate/jobs — Browse Job Openings
 */

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  Briefcase, Search, MapPin, Clock, Filter,
  Building2, ArrowRight, CheckCircle2, Sparkles,
  Zap, X,
} from "lucide-react";

/* ── Demo jobs ─────────────────────────────────────────────────────────── */
const JOBS = [
  {
    id: 1, company: "Google India",   role: "STEP Intern",          location: "Bangalore",  type: "Internship",
    ctc: "₹45 LPA", deadline: "Jul 5, 2026", tags: ["Python", "ML", "DSA"],
    desc: "Join Google's Student Training in Engineering Program. Work on large-scale systems with top engineers.",
    aiScore: 85, tier: "Dream", spots: 5,
  },
  {
    id: 2, company: "Microsoft",      role: "Software Engineer",    location: "Hyderabad",  type: "Full-time",
    ctc: "₹40 LPA", deadline: "Jul 8, 2026",  tags: ["C#", "Azure", "Cloud"],
    desc: "Build next-generation cloud solutions on Azure. Work with a global engineering team.",
    aiScore: 80, tier: "Dream", spots: 10,
  },
  {
    id: 3, company: "Amazon",         role: "SDE-I",                location: "Chennai",    type: "Full-time",
    ctc: "₹35 LPA", deadline: "Jul 12, 2026", tags: ["Java", "AWS", "DSA"],
    desc: "Join Amazon's world-class engineering organization and help build the future of commerce.",
    aiScore: 78, tier: "Dream", spots: 20,
  },
  {
    id: 4, company: "Accenture",      role: "Associate",            location: "Pune",       type: "Full-time",
    ctc: "₹8 LPA",  deadline: "Jul 15, 2026", tags: ["React", "Node.js", "SQL"],
    desc: "Work on digital transformation projects for Fortune 500 clients across various industries.",
    aiScore: 60, tier: "Mass", spots: 100,
  },
  {
    id: 5, company: "Infosys",        role: "Systems Engineer",     location: "Mysuru",     type: "Full-time",
    ctc: "₹6.5 LPA", deadline: "Jul 20, 2026", tags: ["Java", "Spring Boot"],
    desc: "Start your career at one of India's largest IT companies with global exposure.",
    aiScore: 55, tier: "Mass", spots: 200,
  },
  {
    id: 6, company: "Flipkart",       role: "SDE Intern",           location: "Bangalore",  type: "Internship",
    ctc: "₹80K/mo", deadline: "Jun 30, 2026", tags: ["Java", "System Design"],
    desc: "6-month internship at India's leading e-commerce company. PPO opportunity available.",
    aiScore: 75, tier: "Super Dream", spots: 8,
  },
];

const TIER_CONFIG: Record<string, { color: string; bg: string; border: string; dot: string }> = {
  "Super Dream": { color: "text-yellow-700", bg: "bg-yellow-50",  border: "border-yellow-200", dot: "bg-yellow-500" },
  "Dream":       { color: "text-violet-700", bg: "bg-violet-50",  border: "border-violet-200", dot: "bg-violet-500" },
  "Mass":        { color: "text-gray-600",   bg: "bg-gray-50",    border: "border-gray-200",   dot: "bg-gray-400"  },
};

export default function CandidateJobsPage() {
  const [search, setSearch]   = useState("");
  const [filter, setFilter]   = useState<"All" | "Full-time" | "Internship">("All");
  const [applied, setApplied] = useState<number[]>([]);

  const filtered = JOBS.filter((j) => {
    const matchSearch = !search || j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.role.toLowerCase().includes(search.toLowerCase()) ||
      j.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "All" || j.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">

      {/* ── Page Header ── */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center">
              <Briefcase size={16} className="text-violet-600" />
            </div>
            Browse Jobs
          </h1>
          <p className="text-sm text-gray-500 mt-1 ml-0.5">
            <span className="font-semibold text-gray-700">{filtered.length}</span> open positions available for you
          </p>
        </div>

        {/* Stats summary */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {(["All", "Full-time", "Internship"] as const).map((f) => {
            const count = f === "All" ? JOBS.length : JOBS.filter((j) => j.type === f).length;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "flex flex-col items-center px-4 py-2 rounded-xl border text-sm transition-all",
                  filter === f
                    ? "bg-violet-600 text-white border-violet-600 shadow-lg shadow-violet-200/50"
                    : "bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:bg-violet-50/30"
                )}
              >
                <span className="text-base font-bold leading-none">{count}</span>
                <span className={cn("text-[10px] mt-0.5 font-medium", filter === f ? "text-violet-100" : "text-gray-400")}>{f}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Search + Filter bar ── */}
      <div className="flex flex-wrap gap-3 items-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by company, role, or skill…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-300 bg-gray-50/50 transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl bg-gray-100 border border-gray-200">
          {(["All", "Full-time", "Internship"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                filter === f
                  ? "bg-white text-violet-700 shadow-sm border border-violet-100"
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Filter size={12} />
          <span>{filtered.length} results</span>
        </div>
      </div>

      {/* ── Job cards grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((job) => {
          const tier = TIER_CONFIG[job.tier];
          const isApplied = applied.includes(job.id);
          const isHighMatch = job.aiScore >= 80;

          return (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-4"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-100 to-violet-50 flex items-center justify-center shrink-0 border border-violet-100">
                    <Building2 size={20} className="text-violet-500" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-gray-900 leading-tight truncate">{job.role}</p>
                    <p className="text-sm text-gray-500 truncate">{job.company}</p>
                  </div>
                </div>
                <span className={cn(
                  "inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full border shrink-0",
                  tier.color, tier.bg, tier.border
                )}>
                  <span className={cn("w-1.5 h-1.5 rounded-full", tier.dot)} />
                  {job.tier}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{job.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {job.tags.map((t) => (
                  <span key={t} className="text-[11px] px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600 font-semibold">{t}</span>
                ))}
              </div>

              {/* Meta row */}
              <div className="flex items-center gap-3 text-[11px] text-gray-400 font-medium">
                <span className="flex items-center gap-1"><MapPin size={11} /> {job.location}</span>
                <span className="text-gray-200">•</span>
                <span className="flex items-center gap-1"><Clock size={11} /> Closes {job.deadline}</span>
                <span className="text-gray-200">•</span>
                <span className="flex items-center gap-1"><Zap size={11} /> {job.spots} spots</span>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                <div>
                  <p className="text-base font-bold text-emerald-600 leading-none">{job.ctc}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{job.type}</p>
                </div>

                <div className="flex items-center gap-2">
                  {/* AI match badge */}
                  <div className={cn(
                    "flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border",
                    isHighMatch
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-gray-50 text-gray-500 border-gray-200"
                  )}>
                    <Sparkles size={10} />
                    {job.aiScore}% match
                  </div>

                  {/* Apply button */}
                  <button
                    onClick={() => setApplied((prev) =>
                      isApplied ? prev.filter((i) => i !== job.id) : [...prev, job.id]
                    )}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all",
                      isApplied
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                        : "bg-violet-600 hover:bg-violet-700 text-white shadow-md shadow-violet-200/50 hover:shadow-violet-300/50"
                    )}
                  >
                    {isApplied
                      ? <><CheckCircle2 size={13} /> Applied</>
                      : <>Apply Now <ArrowRight size={13} /></>
                    }
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-24">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Search size={28} className="text-gray-300" />
          </div>
          <p className="text-sm font-semibold text-gray-500">No jobs found</p>
          <p className="text-xs text-gray-400 mt-1">Try adjusting your search or filter</p>
          <button
            onClick={() => { setSearch(""); setFilter("All"); }}
            className="mt-4 text-xs text-violet-600 hover:text-violet-800 font-medium"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
