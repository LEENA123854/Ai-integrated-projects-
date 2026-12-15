/**
 * app/(recruiter)/drive/postings/page.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Job Postings page — shows a list of all postings fetched from the DB
 * plus the CreateJobForm to add new ones.
 *
 * This is a Server Component: data is fetched at request time; no useEffect
 * needed. The CreateJobForm is a Client Component imported below.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import CreateJobForm from "@/components/CreateJobForm";
import { Briefcase, CalendarDays } from "lucide-react";

export const dynamic = "force-dynamic"; // always fetch fresh data

// ── Helper: format date ───────────────────────────────────────────────────────
function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function JobPostingsPage() {
  // Fetch all postings, newest first
  const postings = await prisma.job.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-full p-6 space-y-8 bg-white">

      {/* ── Page header ─────────────────────────────────────────────── */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Job Postings
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage open roles — {postings.length} posting{postings.length !== 1 ? "s" : ""} active
        </p>
      </div>

      {/* ── Two-column layout: form left, list right ───────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-[480px_1fr] gap-8 items-start">

        {/* ── Create form ─────────────────────────────────────────────── */}
        <div className="xl:sticky xl:top-6">
          <CreateJobForm />
        </div>

        {/* ── Postings list ─────────────────────────────────────────────── */}
        <div className="space-y-4">
          {postings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center
                            bg-gray-50 border border-gray-200 rounded-2xl">
              <Briefcase size={36} className="text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">No job postings yet.</p>
              <p className="text-gray-400 text-sm mt-1">
                Fill in the form to create your first posting.
              </p>
            </div>
          ) : (
            postings.map((posting: Prisma.JobGetPayload<Record<string, never>>) => (
              <article
                key={posting.id}
                className="
                  bg-white border border-gray-200 rounded-xl p-5 shadow-sm
                  hover:border-blue-300 hover:shadow-md
                  transition-all duration-200
                "
                aria-label={`Job posting: ${posting.title}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex items-center justify-center w-9 h-9 shrink-0
                                     rounded-lg bg-blue-50 text-blue-600">
                      <Briefcase size={16} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-gray-900 truncate">
                        {posting.title}
                      </h2>
                      <p className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                        <CalendarDays size={11} />
                        {formatDate(posting.createdAt)}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 inline-flex items-center px-2.5 py-1 rounded-full
                                   bg-emerald-50 border border-emerald-200
                                   text-emerald-700 text-[11px] font-semibold uppercase tracking-wide">
                    Active
                  </span>
                </div>

                {/* Description excerpt */}
                <p className="mt-3 text-sm text-gray-500 line-clamp-3 leading-relaxed">
                  {posting.description}
                </p>
              </article>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
