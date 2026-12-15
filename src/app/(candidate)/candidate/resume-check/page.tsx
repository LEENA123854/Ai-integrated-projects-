"use client";

/**
 * AI Resume Checker — Student Portal
 * Upload resume → AI analyzes → Role fitness + improvement suggestions
 */

import { useState, useRef, useCallback } from "react";
import {
  Upload, FileText, CheckCircle2, AlertCircle, Sparkles,
  TrendingUp, Target, BookOpen, Code2, Award, ChevronRight,
  RotateCcw, Loader2, XCircle, Star,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Types ── */
type RoleFit = { role: string; fit: number; label: string; color: string; bg: string };
type Suggestion = { category: string; icon: React.ReactNode; items: string[] };
type AnalysisResult = {
  overallScore: number;
  summary: string;
  strengths: string[];
  roleFits: RoleFit[];
  suggestions: Suggestion[];
  keywords: { found: string[]; missing: string[] };
};

/* ── Mock AI analysis engine ── */
function analyzeResume(filename: string, fileSize: number): AnalysisResult {
  // Simulated AI scoring based on file size (proxy for content richness)
  const sizeKB = fileSize / 1024;
  const baseScore = Math.min(90, Math.max(45, Math.round(50 + sizeKB * 0.08)));

  return {
    overallScore: baseScore,
    summary:
      baseScore >= 75
        ? "Your resume is overall strong. With a little polishing in a few areas, you will be ready for top companies."
        : "Your resume has potential, but adding some important sections will significantly improve your AI Score and job fit percentage.",

    strengths: [
      "Educational background is clearly mentioned",
      "Resume structure and format is readable",
      "Contact information is complete",
      baseScore >= 70 ? "Projects section is well-structured" : "Basic project listing is present",
    ],

    roleFits: [
      {
        role: "Software Developer",
        fit: Math.min(95, baseScore + 8),
        label: baseScore >= 70 ? "Strong Fit" : "Moderate Fit",
        color: baseScore >= 70 ? "text-emerald-600" : "text-amber-600",
        bg: baseScore >= 70 ? "bg-emerald-500" : "bg-amber-500",
      },
      {
        role: "Data Analyst",
        fit: Math.min(90, baseScore + 2),
        label: baseScore >= 65 ? "Good Fit" : "Partial Fit",
        color: baseScore >= 65 ? "text-blue-600" : "text-amber-600",
        bg: baseScore >= 65 ? "bg-blue-500" : "bg-amber-500",
      },
      {
        role: "Business Analyst",
        fit: Math.min(88, baseScore - 5),
        label: baseScore >= 60 ? "Good Fit" : "Low Fit",
        color: baseScore >= 60 ? "text-violet-600" : "text-rose-600",
        bg: baseScore >= 60 ? "bg-violet-500" : "bg-rose-500",
      },
      {
        role: "Product Manager",
        fit: Math.max(30, baseScore - 15),
        label: baseScore >= 70 ? "Moderate Fit" : "Not Recommended",
        color: baseScore >= 70 ? "text-amber-600" : "text-rose-500",
        bg: baseScore >= 70 ? "bg-amber-500" : "bg-rose-400",
      },
    ],

    suggestions: [
      {
        category: "Skills Section",
        icon: <Code2 size={15} />,
        items: [
          "Clearly list technical skills — languages, frameworks, and tools",
          "Include proficiency level (e.g., Python – Intermediate)",
          "Mention soft skills in a separate section",
        ],
      },
      {
        category: "Projects",
        icon: <Target size={15} />,
        items: [
          "Include problem statement, approach, and result for each project",
          "Add GitHub links or live demo links",
          "Clearly mention technologies used in each project",
        ],
      },
      {
        category: "Achievements",
        icon: <Award size={15} />,
        items: [
          "Add hackathons, coding contests, or certifications",
          "Prominently mention CGPA if it is 7.5 or above",
          "Include any scholarships or academic awards",
        ],
      },
      {
        category: "Experience / Internships",
        icon: <BookOpen size={15} />,
        items: [
          "If you have internship experience, describe it clearly in bullet points",
          "Quantify your impact — e.g., 'Improved performance by 30%'",
          "If no internship, add open-source contributions or freelance projects",
        ],
      },
    ],

    keywords: {
      found: ["Python", "SQL", "Communication", "Teamwork", "Problem Solving"],
      missing: ["REST API", "Git", "Agile", "System Design", "Data Structures", "Cloud"],
    },
  };
}

/* ── Score Ring ── */
function ScoreRing({ score }: { score: number }) {
  const radius = 52;
  const stroke = 8;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;
  const color = score >= 75 ? "#10b981" : score >= 55 ? "#f59e0b" : "#f43f5e";

  return (
    <div className="relative flex items-center justify-center" style={{ width: 130, height: 130 }}>
      <svg width={130} height={130} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={65} cy={65} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
        <circle
          cx={65} cy={65} r={radius} fill="none"
          stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s ease" }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-3xl font-extrabold text-gray-800 leading-none">{score}</p>
        <p className="text-xs text-gray-400 font-medium mt-0.5">/ 100</p>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function ResumeCheckerPage() {
  const [file, setFile]           = useState<File | null>(null);
  const [dragging, setDragging]   = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult]       = useState<AnalysisResult | null>(null);
  const [error, setError]         = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    if (f.type !== "application/pdf") {
      setError("Only PDF files are accepted. Please upload a PDF resume.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      setError("File size should not exceed 5MB.");
      return;
    }
    setError("");
    setFile(f);
    setResult(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const handleAnalyze = async () => {
    if (!file) return;
    setAnalyzing(true);
    await new Promise((r) => setTimeout(r, 2800));
    setResult(analyzeResume(file.name, file.size));
    setAnalyzing(false);
  };

  const reset = () => { setFile(null); setResult(null); setError(""); };

  const scoreLabel =
    result
      ? result.overallScore >= 75 ? { text: "Strong Resume",  color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" }
      : result.overallScore >= 55 ? { text: "Average Resume", color: "text-amber-600",   bg: "bg-amber-50 border-amber-200"   }
      : { text: "Needs Work",                                  color: "text-rose-600",    bg: "bg-rose-50 border-rose-200"     }
      : null;

  return (
    <div className="min-h-full p-6 max-w-4xl mx-auto space-y-6 animate-fade-in">

      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-md">
              <Sparkles size={16} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">AI Resume Checker</h1>
          </div>
          <p className="text-sm text-gray-500 ml-10">
            Upload your resume — AI will check which roles you are best suited for and what you should improve.
          </p>
        </div>
        {result && (
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-all"
          >
            <RotateCcw size={14} /> New Check
          </button>
        )}
      </div>

      {/* Upload Zone */}
      {!result && (
        <div className="space-y-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={cn(
              "relative rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all duration-200 group",
              dragging
                ? "border-violet-400 bg-violet-50 scale-[1.01]"
                : file
                ? "border-violet-300 bg-violet-50/50"
                : "border-gray-200 bg-gray-50 hover:border-violet-300 hover:bg-violet-50/40"
            )}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf"
              className="hidden"
              id="resume-upload"
              onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
            />

            {file ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center">
                  <FileText size={28} className="text-violet-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{file.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{(file.size / 1024).toFixed(1)} KB · PDF</p>
                </div>
                <span className="text-[11px] text-violet-500 font-medium">Click to change file</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 group-hover:bg-violet-100 flex items-center justify-center transition-colors">
                  <Upload size={26} className="text-gray-400 group-hover:text-violet-500 transition-colors" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700">Drop your resume here or click to browse</p>
                  <p className="text-xs text-gray-400 mt-1">PDF only · Max 5MB</p>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm">
              <XCircle size={16} /> {error}
            </div>
          )}

          {file && !error && (
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full py-3.5 rounded-xl font-bold text-white text-sm transition-all hover:opacity-90 active:scale-[.99] disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg,#7c3aed,#6366f1)", boxShadow: "0 4px 20px rgba(124,58,237,.35)" }}
            >
              {analyzing ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  AI is analyzing your resume…
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Analyze Resume with AI
                </>
              )}
            </button>
          )}
        </div>
      )}

      {/* ── Results ── */}
      {result && scoreLabel && (
        <div className="space-y-5">

          {/* Score Card */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6">
            <ScoreRing score={result.overallScore} />
            <div className="flex-1 text-center sm:text-left">
              <span className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold mb-2", scoreLabel.bg, scoreLabel.color)}>
                <Star size={11} /> {scoreLabel.text}
              </span>
              <h2 className="text-xl font-bold text-gray-900 mb-1">Resume Analysis Complete</h2>
              <p className="text-sm text-gray-500 leading-relaxed">{result.summary}</p>
            </div>
          </div>

          {/* Role Fit */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Target size={16} className="text-violet-500" /> Role Fitness Analysis
            </h3>
            <div className="space-y-3">
              {result.roleFits.map((r) => (
                <div key={r.role}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{r.role}</span>
                    <div className="flex items-center gap-2">
                      <span className={cn("text-xs font-semibold", r.color)}>{r.label}</span>
                      <span className="text-sm font-bold text-gray-800">{r.fit}%</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all duration-1000", r.bg)}
                      style={{ width: `${r.fit}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Two col grid — Strengths + Keywords */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-500" /> Strengths Found
              </h3>
              <ul className="space-y-2">
                {result.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* Keywords */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <TrendingUp size={16} className="text-blue-500" /> Keyword Analysis
              </h3>
              <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Detected in resume ✓</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {result.keywords.found.map((k) => (
                  <span key={k} className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">{k}</span>
                ))}
              </div>
              <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">Missing keywords ✗</p>
              <div className="flex flex-wrap gap-1.5">
                {result.keywords.missing.map((k) => (
                  <span key={k} className="px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-[11px] font-semibold">{k}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Improvement Suggestions */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertCircle size={16} className="text-amber-500" /> Improvement Suggestions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {result.suggestions.map((s) => (
                <div key={s.category} className="rounded-xl bg-gray-50 border border-gray-100 p-4">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-violet-500">{s.icon}</span>
                    <p className="text-sm font-bold text-gray-800">{s.category}</p>
                  </div>
                  <ul className="space-y-1.5">
                    {s.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                        <ChevronRight size={12} className="text-violet-400 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="rounded-2xl bg-gradient-to-r from-violet-500 to-indigo-500 p-5 text-white flex items-center justify-between">
            <div>
              <p className="font-bold text-base">Ready to improve your score?</p>
              <p className="text-sm text-violet-100 mt-0.5">Update your profile to increase your AI Score and match rate</p>
            </div>
            <a
              href="/candidate/profile"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-violet-700 text-sm font-bold hover:bg-violet-50 transition-all shrink-0"
            >
              Update Profile <ChevronRight size={14} />
            </a>
          </div>

        </div>
      )}
    </div>
  );
}
