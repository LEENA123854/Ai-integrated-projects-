'use client';

/**
 * app/(recruiter)/drive/offers/page.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Offer Management — client component.
 * Fetches live data from /api/offers with useEffect.
 * Shows loading skeleton, empty state, stat cards, and a rich offer list.
 * Status badges are conditionally styled.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  CheckCircle2, XCircle, Hourglass, TrendingUp,
  Building2, GraduationCap, Loader2, InboxIcon,
  IndianRupee, CalendarDays, RefreshCw,
} from 'lucide-react';

const POLL_INTERVAL_MS = 30_000; // refetch every 30 seconds

// ── Types ─────────────────────────────────────────────────────────────────────

interface Candidate {
  id:       number;
  name:     string;
  college:  string;
  aiScore:  number;
  email:    string | null;
}

interface Company {
  id:   number;
  name: string;
  tier: string;
}

interface Job {
  id:        number;
  title:     string;
  minSalary: number | null;
  maxSalary: number | null;
  company:   Company;
}

interface Offer {
  id:          number;
  status:      string;
  salary:      number | null;
  joiningDate: string | null;
  notes:       string | null;
  offeredAt:   string;
  candidate:   Candidate;
  job:         Job;
}

// ── Status configuration ──────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  string,
  { label: string; icon: React.ElementType; rowBorder: string; badge: string }
> = {
  ACCEPTED: {
    label:     'Accepted',
    icon:      CheckCircle2,
    rowBorder: 'border-l-4 border-l-emerald-500',
    badge:     'bg-emerald-50 text-emerald-700 border border-emerald-200',
  },
  PENDING: {
    label:     'Pending',
    icon:      Hourglass,
    rowBorder: 'border-l-4 border-l-amber-500',
    badge:     'bg-amber-50 text-amber-700 border border-amber-200',
  },
  REJECTED: {
    label:     'Rejected',
    icon:      XCircle,
    rowBorder: 'border-l-4 border-l-red-400',
    badge:     'bg-red-50 text-red-700 border border-red-200',
  },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function initials(name: string) {
  return (name || '?')
    .trim()
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase() || '?';
}

/** Format a single LPA value → "₹18 LPA" */
function formatLPA(n: number | null | undefined) {
  if (!n) return null;
  return `₹${n} LPA`;
}

/** Format the job package range → "₹15 – 25 LPA" */
function formatPackage(min: number | null, max: number | null) {
  if (!min && !max) return null;
  if (min && max && min !== max) return `₹${min} – ${max} LPA`;
  return `₹${min ?? max} LPA`;
}

// ── Loading skeleton ──────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-5 py-4 border-l-4 border-l-gray-200 animate-pulse">
      <div className="w-9 h-9 rounded-full bg-gray-200 shrink-0" />
      <div className="flex-1 space-y-2 min-w-0">
        <div className="h-3 w-40 rounded bg-gray-200" />
        <div className="h-2.5 w-28 rounded bg-gray-100" />
      </div>
      <div className="hidden md:block h-3 w-32 rounded bg-gray-200" />
      <div className="h-6 w-20 rounded-full bg-gray-200 shrink-0" />
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function OffersPage() {
  const [offers,     setOffers]     = useState<Offer[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error,      setError]      = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchOffers = useCallback(async (isInitial = false) => {
    if (isInitial) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }
    try {
      const res = await fetch('/api/offers', { cache: 'no-store' });
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const data: Offer[] = await res.json();
      setOffers(data);
      setError(null);
      setLastUpdated(new Date());
    } catch (e: any) {
      setError(e.message ?? 'Failed to load offers');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchOffers(true);
    intervalRef.current = setInterval(() => fetchOffers(false), POLL_INTERVAL_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchOffers]);

  // ── Derived stats ─────────────────────────────────────────────────────────
  const accepted       = offers.filter((o) => o.status === 'ACCEPTED').length;
  const pending        = offers.filter((o) => o.status === 'PENDING').length;
  const rejected       = offers.filter((o) => o.status === 'REJECTED').length;
  const acceptanceRate = offers.length > 0
    ? ((accepted / offers.length) * 100).toFixed(0)
    : '0';

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-full p-6 space-y-8 bg-white">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Offer Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading
              ? 'Loading placement offers…'
              : `Track and manage ${offers.length} placement offer${offers.length !== 1 ? 's' : ''} — Season 2026`}
          </p>
        </div>

        {/* Right-side controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Live indicator */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
                          bg-white border border-gray-200 text-xs text-gray-500 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            LIVE
            {lastUpdated && (
              <span className="text-gray-400 ml-1">
                · updated {lastUpdated.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            )}
          </div>

          {/* Manual refresh button */}
          <button
            onClick={() => fetchOffers(false)}
            disabled={loading || refreshing}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full
                       bg-white border border-gray-200 text-xs text-gray-500 shadow-sm
                       hover:text-gray-800 hover:border-gray-300 transition-colors
                       disabled:opacity-40 disabled:cursor-not-allowed"
            title="Refresh now"
          >
            <RefreshCw size={11} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>

          {/* Acceptance rate pill */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full
                          bg-emerald-50 border border-emerald-200
                          text-emerald-700 text-xs font-semibold">
            <TrendingUp size={12} />
            {acceptanceRate}% Acceptance Rate
          </div>
        </div>
      </div>

      {/* ── Error banner ────────────────────────────────────────────────── */}
      {error && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl
                        bg-red-50 border border-red-200 text-red-700 text-sm">
          <XCircle size={15} />
          {error} — please refresh the page.
        </div>
      )}

      {/* ── Stat cards ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Accepted', value: accepted, icon: CheckCircle2, cls: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
          { label: 'Pending',  value: pending,  icon: Hourglass,    cls: 'text-amber-600',   bg: 'bg-amber-50  border-amber-200'  },
          { label: 'Rejected', value: rejected, icon: XCircle,      cls: 'text-red-600',     bg: 'bg-red-50    border-red-200'    },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`rounded-xl p-5 border ${s.bg} flex items-center gap-4 bg-white shadow-sm`}>
              <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${s.bg} ${s.cls} shrink-0`}>
                <Icon size={18} />
              </span>
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide">{s.label}</p>
                {loading
                  ? <div className="h-8 w-10 rounded bg-gray-100 animate-pulse mt-1" />
                  : <p className={`text-3xl font-bold ${s.cls}`}>{s.value}</p>}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Offers list ─────────────────────────────────────────────────── */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">All Offers</h2>
          <span className="text-xs text-gray-400">
            {loading ? '…' : `${offers.length} total`}
          </span>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="divide-y divide-gray-100">
            {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && offers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
            <InboxIcon size={36} className="text-gray-300" />
            <p className="text-sm">No offers found.</p>
            <p className="text-xs text-gray-300">Offers will appear here once created.</p>
          </div>
        )}

        {/* Offer rows */}
        {!loading && offers.length > 0 && (
          <div className="divide-y divide-gray-100">
            {offers.map((offer) => {
              const cfg          = STATUS_CONFIG[offer.status] ?? STATUS_CONFIG.PENDING;
              const Icon         = cfg.icon;
              const packageRange = formatPackage(offer.job.minSalary, offer.job.maxSalary);
              const offeredSal   = formatLPA(offer.salary);
              const date         = offer.joiningDate
                ? new Date(offer.joiningDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                : null;

              return (
                <div
                  key={offer.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between
                              gap-3 px-5 py-4 hover:bg-gray-50 transition-colors ${cfg.rowBorder}`}
                >
                  {/* Candidate info */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600
                                    flex items-center justify-center shrink-0 text-white text-xs font-bold">
                      {initials(offer.candidate.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{offer.candidate.name}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-400 truncate">
                        <GraduationCap size={11} />
                        {offer.candidate.college}
                      </div>
                    </div>
                  </div>

                  {/* Role + company */}
                  <div className="hidden md:flex flex-col min-w-0 max-w-xs">
                    <p className="text-sm text-gray-700 truncate">{offer.job.title}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Building2 size={11} />
                      {offer.job.company.name}
                      <span className="ml-1 px-1.5 py-0.5 rounded bg-gray-100 text-[10px] text-gray-500">
                        {offer.job.company.tier}
                      </span>
                    </div>
                  </div>

                  {/* Salary breakdown */}
                  <div className="hidden lg:flex flex-col gap-1 shrink-0 min-w-[160px]">
                    {offer.job.minSalary && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded
                                        bg-blue-50 text-blue-600 border border-blue-200 shrink-0">
                          Fresher
                        </span>
                        <span className="text-xs font-semibold text-gray-700 tabular-nums">
                          ₹{offer.job.minSalary} LPA
                        </span>
                      </div>
                    )}
                    {offer.job.maxSalary && offer.job.maxSalary !== offer.job.minSalary && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded
                                        bg-violet-50 text-violet-600 border border-violet-200 shrink-0">
                          Experienced
                        </span>
                        <span className="text-xs font-semibold text-gray-700 tabular-nums">
                          ₹{offer.job.maxSalary} LPA
                        </span>
                      </div>
                    )}
                    {offer.salary && (
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded shrink-0
                          border ${
                            offer.salary >= (offer.job.maxSalary ?? 0)
                              ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                              : offer.salary >= (offer.job.minSalary ?? 0)
                              ? 'bg-amber-50 text-amber-600 border-amber-200'
                              : 'bg-gray-100 text-gray-500 border-gray-200'
                          }`}>
                          Offered
                        </span>
                        <span className="text-xs font-bold text-gray-900 tabular-nums">
                          ₹{offer.salary} LPA
                        </span>
                      </div>
                    )}
                  </div>

                  {/* AI score mini-bar */}
                  <div className="hidden lg:flex items-center gap-2 shrink-0">
                    <div className="w-16 h-1.5 rounded-full bg-gray-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          offer.candidate.aiScore >= 80 ? 'bg-emerald-500' :
                          offer.candidate.aiScore >= 60 ? 'bg-amber-500' : 'bg-gray-400'
                        }`}
                        style={{ width: `${offer.candidate.aiScore}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 tabular-nums w-6 text-right">
                      {offer.candidate.aiScore}
                    </span>
                  </div>

                  {/* Status badge */}
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1
                                    rounded-full text-[11px] font-semibold shrink-0 ${cfg.badge}`}>
                    <Icon size={11} />
                    {cfg.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
