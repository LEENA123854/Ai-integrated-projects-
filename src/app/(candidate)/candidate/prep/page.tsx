"use client";

/**
 * /candidate/prep — Interview Prep (AIVideoInterview + MCQ Mock Test)
 */

import { useState } from "react";
import { AIVideoInterview } from "@/components/interview-prep/AIVideoInterview";
import { MCQTest } from "@/components/interview-prep/MCQTest";
import {
  BrainCircuit, Video, BookOpen, Sparkles,
  ArrowRight, Award,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: <Video size={22} />, title: "AI Video Interview",
    desc: "Get interviewed live by Alex, your AI interviewer. Voice-based Q&A with real-time feedback.",
    color: "text-fuchsia-600", bg: "bg-fuchsia-50", border: "border-fuchsia-100", id: "video",
  },
  {
    icon: <BookOpen size={22} />, title: "MCQ Mock Tests",
    desc: "Timed multiple-choice tests covering Technical, DSA, System Design, HR & Behavioral rounds.",
    color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100", id: "mcq",
  },
];

const TIPS = [
  "Structure behavioral answers using STAR: Situation → Task → Action → Result",
  "For DSA questions: explain your thought process before writing code",
  "Always ask 2–3 thoughtful questions at the end of an interview",
  "Quantify your achievements — numbers make answers memorable",
  "Practice out loud: saying answers aloud is very different from thinking them",
];

export default function CandidatePrepPage() {
  const [mode, setMode] = useState<"home" | "video" | "mcq">("home");

  if (mode === "video") {
    return (
      <div className="h-full">
        <AIVideoInterview onBack={() => setMode("home")} />
      </div>
    );
  }

  if (mode === "mcq") {
    return (
      <div className="h-full">
        <MCQTest onBack={() => setMode("home")} />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <BrainCircuit size={22} className="text-violet-500" /> Interview Prep
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Practice with AI-powered tools to ace your placement interviews
        </p>
      </div>

      {/* Score card */}
      <div
        className="relative rounded-3xl p-7 text-white overflow-hidden"
        style={{ background: "linear-gradient(135deg,#7c3aed,#8b5cf6 55%,#a78bfa)" }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 70% 50%, white 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
        <div className="relative flex items-center justify-between gap-6">
          <div>
            <p className="text-white/70 text-sm mb-1 flex items-center gap-1.5"><Award size={13} /> Your Prep Score</p>
            <p className="text-5xl font-black mb-1">78<span className="text-2xl font-bold text-white/60">/100</span></p>
            <p className="text-white/70 text-xs">Improve to 90+ for interview confidence</p>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { label: "Mocks Done",    value: "6"  },
              { label: "Best Score",    value: "84" },
              { label: "Hours Practised", value: "3.5" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-[11px] text-white/60 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mode cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {FEATURES.map((f) => (
          <div
            key={f.id}
            className={cn("rounded-2xl border p-6 flex flex-col gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200", f.bg, f.border)}
          >
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center bg-white shadow-sm", f.color)}>
              {f.icon}
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 mb-1">{f.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
            {f.id === "video" ? (
              <button
                onClick={() => setMode("video")}
                className="mt-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-semibold shadow-md shadow-fuchsia-200 transition-all self-start"
              >
                <Video size={15} /> Start AI Interview <ArrowRight size={14} />
              </button>
            ) : (
              <button
                onClick={() => setMode("mcq")}
                className="mt-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all self-start"
              >
                <BookOpen size={15} /> Start MCQ Test <ArrowRight size={14} />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 mb-4">
          <Sparkles size={15} className="text-amber-500" /> Interview Pro Tips
        </h3>
        <ul className="space-y-3">
          {TIPS.map((tip, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
              <span className="w-5 h-5 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 text-[10px] font-bold shrink-0 mt-0.5">
                {i + 1}
              </span>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
