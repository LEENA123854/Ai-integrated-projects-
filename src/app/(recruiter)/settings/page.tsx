/**
 * src/app/(recruiter)/settings/page.tsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Settings Page — Company Profile · Team Management · Portal Configuration
 *
 * Architecture:
 *  - Server Component fetches data directly from Prisma (RSC pattern)
 *  - Client components handle tab switching and form interactions
 *  - Server Actions handle all mutations
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { Suspense } from "react";
import prisma from "@/lib/prisma";
import SettingsTabs from "@/components/settings/SettingsTabs";

const DEFAULT_COMPANY_ID = 1;

async function ensureCompany() {
  // Try to find first, create only if none exist
  const existing = await prisma.company.findFirst();
  if (existing) return existing;
  return prisma.company.create({
    data: {
      name: "My Organisation",
      tier: "STANDARD",
      industry: "",
      website: "",
      logoUrl: "",
      description: "",
    },
  });
}

async function ensurePortalConfig() {
  const company = await ensureCompany();
  return prisma.portalConfig.upsert({
    where: { companyId: company.id },
    update: {},
    create: {
      companyId: company.id,
      primaryColor: "#6366f1",
      aiScoreThreshold: 70,
      emailNotifications: true,
      slackWebhook: "",
    },
  });
}

export default async function SettingsPage() {
  const company = await ensureCompany();
  const [teamMembers, portalConfig] = await Promise.all([
    prisma.teamMember.findMany({
      where: { companyId: company.id },
      orderBy: { createdAt: "asc" },
    }),
    ensurePortalConfig(),
  ]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 text-sm mt-1">
          Manage your company profile, team, and portal preferences.
        </p>
      </div>

      <Suspense fallback={<div className="text-slate-400">Loading settings…</div>}>
        <SettingsTabs
          company={company}
          teamMembers={teamMembers}
          portalConfig={portalConfig}
        />
      </Suspense>
    </div>
  );
}
