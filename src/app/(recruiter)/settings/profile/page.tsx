'use client';

/**
 * app/(recruiter)/settings/profile/page.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Admin Profile — view and edit the admin account.
 * Sections:
 *   1. Avatar card with initials / role badge
 *   2. Personal info form  (name, email)
 *   3. Change password form
 *   4. Account metadata  (id, role, created at)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState, useEffect, useCallback } from 'react';
import {
  User, Mail, Lock, Save, Loader2, CheckCircle2,
  ShieldCheck, CalendarDays, KeyRound, Eye, EyeOff,
  AlertCircle, ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// ── Types ─────────────────────────────────────────────────────────────────────

interface AdminProfile {
  id:        string;
  name:      string;
  email:     string;
  role:      string;
  image:     string | null;
  createdAt: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function initials(name: string) {
  return (name || 'A')
    .trim()
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0] ?? '')
    .join('')
    .toUpperCase() || 'A';
}

function roleColor(role: string) {
  switch (role) {
    case 'SUPER_ADMIN': return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
    case 'ADMIN':       return 'bg-purple-500/15 text-purple-400 border-purple-500/30';
    case 'RECRUITER':   return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    default:            return 'bg-slate-700/50 text-slate-400 border-slate-600/30';
  }
}

// ── Input field component ─────────────────────────────────────────────────────

function Field({
  label, icon, type = 'text', value, onChange, placeholder, disabled, hint,
  rightElement,
}: {
  label:         string;
  icon:          React.ReactNode;
  type?:         string;
  value:         string;
  onChange:      (v: string) => void;
  placeholder?:  string;
  disabled?:     boolean;
  hint?:         string;
  rightElement?: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-400 mb-1.5">{label}</label>
      <div className="relative flex items-center">
        <span className="absolute left-3 text-slate-500">{icon}</span>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full pl-9 pr-4 py-2.5 rounded-lg border text-sm text-slate-200',
            'bg-slate-900/60 border-slate-700/60 placeholder-slate-600',
            'focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50',
            'transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
            rightElement && 'pr-10',
          )}
        />
        {rightElement && (
          <span className="absolute right-3">{rightElement}</span>
        )}
      </div>
      {hint && <p className="mt-1 text-[11px] text-slate-600">{hint}</p>}
    </div>
  );
}

// ── Toast ─────────────────────────────────────────────────────────────────────

function Toast({ message, type }: { message: string; type: 'success' | 'error' }) {
  return (
    <div className={cn(
      'fixed bottom-6 right-6 flex items-center gap-2 px-4 py-3 rounded-xl',
      'border shadow-lg text-sm font-medium animate-fade-in z-50',
      type === 'success'
        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
        : 'bg-red-500/15 border-red-500/30 text-red-400',
    )}>
      {type === 'success'
        ? <CheckCircle2 size={15} />
        : <AlertCircle size={15} />}
      {message}
    </div>
  );
}

// ── Section card ──────────────────────────────────────────────────────────────

function Section({ title, description, children }: {
  title:       string;
  description: string;
  children:    React.ReactNode;
}) {
  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-700/40">
        <h2 className="text-sm font-semibold text-slate-200">{title}</h2>
        <p className="text-xs text-slate-500 mt-0.5">{description}</p>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function AdminProfilePage() {
  const [profile,   setProfile]   = useState<AdminProfile | null>(null);
  const [loading,   setLoading]   = useState(true);
  const [saving,    setSaving]    = useState(false);
  const [savingPw,  setSavingPw]  = useState(false);
  const [toast,     setToast]     = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Personal info fields
  const [name,  setName]  = useState('');
  const [email, setEmail] = useState('');

  // Password fields
  const [newPassword,     setNewPassword]     = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw,          setShowPw]          = useState(false);
  const [showConfirmPw,   setShowConfirmPw]   = useState(false);

  // ── Fetch profile ─────────────────────────────────────────────────────────
  const fetchProfile = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/profile');
      if (!res.ok) throw new Error('Failed to load profile');
      const data: AdminProfile = await res.json();
      setProfile(data);
      setName(data.name);
      setEmail(data.email);
    } catch {
      showToast('Could not load profile', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  // ── Toast helper ──────────────────────────────────────────────────────────
  function showToast(message: string, type: 'success' | 'error') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }

  // ── Save personal info ────────────────────────────────────────────────────
  async function handleSaveInfo(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      showToast('Name and email are required', 'error');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/profile', {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ name: name.trim(), email: email.trim() }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? 'Failed to save');
      }
      const updated: AdminProfile = await res.json();
      setProfile(updated);
      showToast('Profile updated successfully', 'success');
    } catch (e: any) {
      showToast(e.message ?? 'Something went wrong', 'error');
    } finally {
      setSaving(false);
    }
  }

  // ── Save password ─────────────────────────────────────────────────────────
  async function handleSavePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!newPassword.trim()) { showToast('Please enter a new password', 'error'); return; }
    if (newPassword.length < 8) { showToast('Password must be at least 8 characters', 'error'); return; }
    if (newPassword !== confirmPassword) { showToast('Passwords do not match', 'error'); return; }

    setSavingPw(true);
    try {
      const res = await fetch('/api/admin/profile', {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ newPassword }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? 'Failed to update password');
      }
      setNewPassword('');
      setConfirmPassword('');
      showToast('Password updated successfully', 'success');
    } catch (e: any) {
      showToast(e.message ?? 'Something went wrong', 'error');
    } finally {
      setSavingPw(false);
    }
  }

  // ── Skeleton ──────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-full p-6 max-w-3xl mx-auto space-y-6 animate-pulse">
        <div className="h-8 w-48 rounded bg-slate-800" />
        <div className="h-32 rounded-xl bg-slate-800/60" />
        <div className="h-48 rounded-xl bg-slate-800/60" />
        <div className="h-40 rounded-xl bg-slate-800/60" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-48 text-rose-400 text-sm">
        <AlertCircle size={16} className="mr-2" /> Failed to load admin profile.
      </div>
    );
  }

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-full p-6 max-w-3xl mx-auto space-y-6 animate-fade-in">

      {/* Back link */}
      <Link href="/settings"
        className="inline-flex items-center gap-1.5 text-xs text-slate-500
                   hover:text-slate-300 transition-colors">
        <ArrowLeft size={13} />
        Back to Settings
      </Link>

      {/* ── Page header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Admin Profile</h1>
        <p className="text-sm text-slate-400 mt-1">
          Manage your personal information and account security.
        </p>
      </div>

      {/* ── Avatar card */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60
                      border border-slate-700/50 rounded-xl p-6
                      flex flex-col sm:flex-row items-center sm:items-start gap-5">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700
                          flex items-center justify-center text-white text-2xl font-bold
                          shadow-lg shadow-blue-900/40">
            {initials(profile.name)}
          </div>
          {/* Online dot */}
          <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full
                           bg-emerald-500 border-2 border-slate-900 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-xl font-bold text-white">{profile.name}</h2>
          <p className="text-sm text-slate-400 mt-0.5">{profile.email}</p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3">
            {/* Role badge */}
            <span className={cn(
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full',
              'text-[11px] font-semibold border',
              roleColor(profile.role),
            )}>
              <ShieldCheck size={11} />
              {profile.role.replace('_', ' ')}
            </span>

            {/* Join date */}
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
                             text-[11px] font-medium bg-slate-800 border border-slate-700
                             text-slate-400">
              <CalendarDays size={11} />
              Joined {new Date(profile.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'long', year: 'numeric',
              })}
            </span>
          </div>
        </div>

        {/* Account ID pill */}
        <div className="hidden sm:block text-right shrink-0">
          <p className="text-[10px] text-slate-600 uppercase tracking-wider mb-1">Account ID</p>
          <p className="text-[11px] font-mono text-slate-500 bg-slate-800/80
                        px-2 py-1 rounded-md border border-slate-700/50">
            {profile.id.slice(0, 16)}…
          </p>
        </div>
      </div>

      {/* ── Personal info */}
      <Section
        title="Personal Information"
        description="Update your display name and email address."
      >
        <form onSubmit={handleSaveInfo} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field
              label="Full Name"
              icon={<User size={14} />}
              value={name}
              onChange={setName}
              placeholder="Ananya Krishnan"
            />
            <Field
              label="Email Address"
              icon={<Mail size={14} />}
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="admin@company.com"
            />
          </div>

          {/* Role — read-only */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">Role</label>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border
                            border-slate-700/60 bg-slate-900/30 text-sm text-slate-500
                            cursor-not-allowed select-none">
              <ShieldCheck size={14} className="text-slate-600" />
              {profile.role.replace('_', ' ')}
              <span className="ml-auto text-[10px] text-slate-700">Read-only</span>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
                         bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold
                         transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving
                ? <><Loader2 size={14} className="animate-spin" /> Saving…</>
                : <><Save size={14} /> Save Changes</>}
            </button>
          </div>
        </form>
      </Section>

      {/* ── Change password */}
      <Section
        title="Change Password"
        description="Set a new password for your admin account."
      >
        <form onSubmit={handleSavePassword} className="space-y-4">
          <Field
            label="New Password"
            icon={<KeyRound size={14} />}
            type={showPw ? 'text' : 'password'}
            value={newPassword}
            onChange={setNewPassword}
            placeholder="Min. 8 characters"
            hint="Use a mix of letters, numbers, and symbols for a strong password."
            rightElement={
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="text-slate-500 hover:text-slate-300 transition-colors"
                tabIndex={-1}
              >
                {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            }
          />
          <Field
            label="Confirm New Password"
            icon={<Lock size={14} />}
            type={showConfirmPw ? 'text' : 'password'}
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Re-enter new password"
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirmPw((s) => !s)}
                className="text-slate-500 hover:text-slate-300 transition-colors"
                tabIndex={-1}
              >
                {showConfirmPw ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            }
          />

          {/* Password strength indicator */}
          {newPassword && (
            <div className="space-y-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => {
                  const strength =
                    (newPassword.length >= 8 ? 1 : 0) +
                    (/[A-Z]/.test(newPassword) ? 1 : 0) +
                    (/[0-9]/.test(newPassword) ? 1 : 0) +
                    (/[^A-Za-z0-9]/.test(newPassword) ? 1 : 0);
                  return (
                    <div
                      key={i}
                      className={cn('h-1 flex-1 rounded-full transition-all', {
                        'bg-red-500':    strength === 1 && i <= strength,
                        'bg-amber-500':  strength === 2 && i <= strength,
                        'bg-blue-500':   strength === 3 && i <= strength,
                        'bg-emerald-500':strength === 4 && i <= strength,
                        'bg-slate-700':  i > strength,
                      })}
                    />
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-600">
                {(() => {
                  const s =
                    (newPassword.length >= 8 ? 1 : 0) +
                    (/[A-Z]/.test(newPassword) ? 1 : 0) +
                    (/[0-9]/.test(newPassword) ? 1 : 0) +
                    (/[^A-Za-z0-9]/.test(newPassword) ? 1 : 0);
                  return ['', 'Weak', 'Fair', 'Good', 'Strong'][s];
                })()}{' '}password
              </p>
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={savingPw || !newPassword}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg
                         bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold
                         transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {savingPw
                ? <><Loader2 size={14} className="animate-spin" /> Updating…</>
                : <><KeyRound size={14} /> Update Password</>}
            </button>
          </div>
        </form>
      </Section>

      {/* ── Account metadata */}
      <Section
        title="Account Details"
        description="Read-only information about your admin account."
      >
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: 'Account ID',   value: profile.id },
            { label: 'Role',         value: profile.role.replace('_', ' ') },
            { label: 'Member since', value: new Date(profile.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
            { label: 'Status',       value: 'Active' },
          ].map((item) => (
            <div key={item.label}
              className="px-4 py-3 rounded-lg bg-slate-800/40 border border-slate-700/30">
              <dt className="text-[10px] text-slate-600 uppercase tracking-wider mb-1">{item.label}</dt>
              <dd className="text-sm font-medium text-slate-300 break-all">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
