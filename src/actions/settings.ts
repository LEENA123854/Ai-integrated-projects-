/**
 * actions/settings.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Server Actions for Settings — Company Profile, Team Management,
 * and Portal Configuration.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";

// ── Shared types ───────────────────────────────────────────────────────────────

export type ActionResult = {
  success: boolean;
  message: string;
  data?: unknown;
};

const DEFAULT_COMPANY_ID = 1;

async function ensureCompany() {
  const existing = await prisma.company.findFirst();
  if (existing) return existing;
  return prisma.company.create({
    data: { name: "My Organisation", tier: "STANDARD" },
  });
}

// ── Company Profile ────────────────────────────────────────────────────────────

/**
 * Update the company profile from a settings form submission.
 */
export async function updateCompanyProfile(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const name = (formData.get("name") as string)?.trim();
  const industry = (formData.get("industry") as string)?.trim() ?? "";
  const website = (formData.get("website") as string)?.trim() ?? "";
  const logoUrl = (formData.get("logoUrl") as string)?.trim() ?? "";
  const description = (formData.get("description") as string)?.trim() ?? "";

  if (!name) {
    return { success: false, message: "Company name is required." };
  }

  try {
    const company = await ensureCompany();
    const updated = await prisma.company.update({
      where: { id: company.id },
      data: { name, industry, website, logoUrl, description },
    });
    revalidatePath("/settings");
    return { success: true, message: "Company profile saved.", data: updated };
  } catch (err) {
    console.error("[updateCompanyProfile]", err);
    return { success: false, message: "Failed to save company profile." };
  }
}

// ── Team Management ────────────────────────────────────────────────────────────

const VALID_ROLES = ["ADMIN", "RECRUITER", "VIEWER"] as const;

/**
 * Invite a new team member.
 */
export async function inviteTeamMember(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const role = (formData.get("role") as string) ?? "RECRUITER";

  if (!name) return { success: false, message: "Name is required." };
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "A valid email address is required." };
  }
  if (!VALID_ROLES.includes(role as (typeof VALID_ROLES)[number])) {
    return { success: false, message: "Invalid role selected." };
  }

  try {
    const company = await ensureCompany();
    const member = await prisma.teamMember.create({
      data: { name, email, role, companyId: company.id },
    });
    revalidatePath("/settings");
    return { success: true, message: `${name} has been added to the team.`, data: member };
  } catch (err: any) {
    if (err?.code === "P2002") {
      return { success: false, message: "A member with this email already exists." };
    }
    console.error("[inviteTeamMember]", err);
    return { success: false, message: "Failed to add team member." };
  }
}

/**
 * Remove a team member by ID.
 */
export async function removeTeamMember(id: number): Promise<ActionResult> {
  try {
    await prisma.teamMember.delete({ where: { id } });
    revalidatePath("/settings");
    return { success: true, message: "Team member removed." };
  } catch (err: any) {
    if (err?.code === "P2025") {
      return { success: false, message: "Team member not found." };
    }
    console.error("[removeTeamMember]", err);
    return { success: false, message: "Failed to remove team member." };
  }
}

/**
 * Update a team member's role.
 */
export async function updateTeamMemberRole(
  id: number,
  role: string
): Promise<ActionResult> {
  if (!VALID_ROLES.includes(role as (typeof VALID_ROLES)[number])) {
    return { success: false, message: "Invalid role." };
  }
  try {
    const member = await prisma.teamMember.update({
      where: { id },
      data: { role },
    });
    revalidatePath("/settings");
    return { success: true, message: "Role updated.", data: member };
  } catch (err: any) {
    if (err?.code === "P2025") {
      return { success: false, message: "Team member not found." };
    }
    console.error("[updateTeamMemberRole]", err);
    return { success: false, message: "Failed to update role." };
  }
}

// ── Portal Configuration ───────────────────────────────────────────────────────

/**
 * Update portal configuration from a settings form submission.
 */
export async function updatePortalConfig(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const primaryColor = (formData.get("primaryColor") as string) ?? "#6366f1";
  const aiScoreThreshold = Number(formData.get("aiScoreThreshold") ?? 70);
  const emailNotifications = formData.get("emailNotifications") === "true";
  const slackWebhook = (formData.get("slackWebhook") as string)?.trim() ?? "";

  if (aiScoreThreshold < 0 || aiScoreThreshold > 100) {
    return { success: false, message: "AI score threshold must be between 0 and 100." };
  }

  try {
    const company = await ensureCompany();
    const config = await prisma.portalConfig.upsert({
      where: { companyId: company.id },
      update: { primaryColor, aiScoreThreshold, emailNotifications, slackWebhook },
      create: {
        companyId: company.id,
        primaryColor,
        aiScoreThreshold,
        emailNotifications,
        slackWebhook,
      },
    });
    revalidatePath("/settings");
    return { success: true, message: "Portal configuration saved.", data: config };
  } catch (err) {
    console.error("[updatePortalConfig]", err);
    return { success: false, message: "Failed to save portal configuration." };
  }
}
