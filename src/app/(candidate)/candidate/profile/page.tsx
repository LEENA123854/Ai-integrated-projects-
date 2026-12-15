"use client";

/**
 * /candidate/profile — My Profile
 */

import { useState } from "react";
import { cn } from "@/lib/utils";
import { getAvatarPalette, getInitials } from "@/lib/utils";
import {
  User, Mail, GraduationCap, Star, Save, Pencil,
  CheckCircle2, Plus, X, Briefcase, BarChart3,
  Award, Phone, MapPin, Link as LinkIcon,
} from "lucide-react";

const DEMO = {
  name: "Arjun Sharma",
  email: "arjun.sharma@iitb.ac.in",
  phone: "+91 98765 43210",
  college: "IIT Bombay",
  branch: "Computer Science & Engineering",
  year: "Final Year (2026)",
  cgpa: "8.7",
  location: "Mumbai, Maharashtra",
  resumeUrl: "https://drive.google.com/arjun-resume",
  linkedIn: "linkedin.com/in/arjun-sharma",
  aiScore: 82,
  skills: ["React", "Node.js", "Python", "DSA", "SQL", "Machine Learning", "TypeScript"],
  achievements: [
    "Ranked 1st in College Code Sprint 2025",
    "Published paper on NLP at IISC symposium",
    "Google Summer of Code participant 2024",
  ],
};

const SKILL_COLORS = [
  "bg-violet-100 text-violet-700 border-violet-200",
  "bg-blue-100 text-blue-700 border-blue-200",
  "bg-emerald-100 text-emerald-700 border-emerald-200",
  "bg-amber-100 text-amber-700 border-amber-200",
  "bg-fuchsia-100 text-fuchsia-700 border-fuchsia-200",
];

export default function CandidateProfilePage() {
  const [editing, setEditing] = useState(false);
  const [data, setData] = useState(DEMO);
  const [newSkill, setNewSkill] = useState("");
  const [saved, setSaved] = useState(false);

  const pal = getAvatarPalette(data.name);
  const initials = getInitials(data.name);

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const addSkill = () => {
    const s = newSkill.trim();
    if (s && !data.skills.includes(s)) {
      setData((d) => ({ ...d, skills: [...d.skills, s] }));
    }
    setNewSkill("");
  };

  const removeSkill = (skill: string) => {
    setData((d) => ({ ...d, skills: d.skills.filter((s) => s !== skill) }));
  };

  const Field = ({ label, icon, field, type = "text" }: {
    label: string; icon: React.ReactNode; field: keyof typeof DEMO; type?: string;
  }) => (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
        {icon} {label}
      </label>
      {editing ? (
        <input
          type={type}
          value={data[field] as string}
          onChange={(e) => setData((d) => ({ ...d, [field]: e.target.value }))}
          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-300 bg-white"
        />
      ) : (
        <p className="text-sm text-gray-800 py-2">{data[field] as string}</p>
      )}
    </div>
  );

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <User size={22} className="text-violet-500" /> My Profile
        </h1>
        <div className="flex items-center gap-3">
          {saved && (
            <span className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
              <CheckCircle2 size={15} /> Saved!
            </span>
          )}
          {editing ? (
            <>
              <button onClick={() => setEditing(false)} className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-all">
                Cancel
              </button>
              <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-md shadow-violet-200 transition-all">
                <Save size={14} /> Save Changes
              </button>
            </>
          ) : (
            <button onClick={() => setEditing(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-violet-200 text-violet-600 hover:bg-violet-50 text-sm font-semibold transition-all">
              <Pencil size={14} /> Edit Profile
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Avatar + Score */}
        <div className="space-y-4">
          {/* Avatar card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-4 border-2"
              style={{ background: pal.bg, color: pal.color, borderColor: pal.border }}
            >
              {initials}
            </div>
            <h2 className="text-lg font-bold text-gray-900">{data.name}</h2>
            <p className="text-sm text-gray-500">{data.college}</p>
            <p className="text-xs text-gray-400 mt-0.5">{data.branch}</p>
            <div className="flex items-center justify-center gap-1.5 mt-3 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 w-fit mx-auto">
              <CheckCircle2 size={12} className="text-emerald-500" />
              <span className="text-xs text-emerald-600 font-semibold">Profile Verified</span>
            </div>
          </div>

          {/* AI Score card */}
          <div className="bg-gradient-to-br from-violet-50 to-fuchsia-50 rounded-2xl border border-violet-100 p-5 text-center">
            <p className="text-xs font-bold text-violet-500 uppercase tracking-wider mb-2 flex items-center justify-center gap-1.5">
              <BarChart3 size={12} /> AI Assessment Score
            </p>
            <p className="text-5xl font-black text-violet-700">{data.aiScore}</p>
            <p className="text-xs text-gray-400 mt-1">/100 · Last taken Jun 21</p>
            <div className="mt-3 h-2 bg-violet-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
                style={{ width: `${data.aiScore}%` }} />
            </div>
            <p className="text-[11px] text-gray-500 mt-2">
              {data.aiScore >= 80 ? "🎉 Qualifies for Dream companies!" : `Need ${80 - data.aiScore} more to reach Dream threshold`}
            </p>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 mb-3">
              <Award size={14} className="text-amber-500" /> Achievements
            </h3>
            <ul className="space-y-2">
              {data.achievements.map((a, i) => (
                <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                  <Star size={10} className="text-amber-400 mt-0.5 shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Form fields */}
        <div className="lg:col-span-2 space-y-5">
          {/* Personal info */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
              <User size={14} className="text-violet-500" /> Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name"    icon={<User size={11} />}         field="name"     />
              <Field label="Email"        icon={<Mail size={11} />}         field="email"    type="email" />
              <Field label="Phone"        icon={<Phone size={11} />}        field="phone"    />
              <Field label="Location"     icon={<MapPin size={11} />}       field="location" />
              <Field label="LinkedIn"     icon={<LinkIcon size={11} />}     field="linkedIn" />
              <Field label="Resume URL"   icon={<Briefcase size={11} />}    field="resumeUrl"/>
            </div>
          </div>

          {/* Academic info */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
              <GraduationCap size={14} className="text-violet-500" /> Academic Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="College / University" icon={<GraduationCap size={11} />} field="college" />
              <Field label="Branch"               icon={<Briefcase size={11} />}     field="branch"  />
              <Field label="Year"                 icon={<Star size={11} />}          field="year"    />
              <Field label="CGPA"                 icon={<BarChart3 size={11} />}     field="cgpa"    />
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Star size={14} className="text-violet-500" /> Skills
            </h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {data.skills.map((skill, i) => (
                <div
                  key={skill}
                  className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold", SKILL_COLORS[i % SKILL_COLORS.length])}
                >
                  {skill}
                  {editing && (
                    <button onClick={() => removeSkill(skill)} className="opacity-60 hover:opacity-100 transition-opacity">
                      <X size={11} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {editing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSkill()}
                  placeholder="Add a skill…"
                  className="flex-1 px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
                />
                <button onClick={addSkill}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-700 text-sm font-semibold transition-all">
                  <Plus size={14} /> Add
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
