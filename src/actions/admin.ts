/**
 * actions/admin.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Server Actions for Super-Admin / Admin operations.
 *
 * registerNewCompany — onboards a new Corporate Partner:
 *   1. Creates the Company record.
 *   2. Creates the first RECRUITER User account (bcrypt-hashed temp password).
 *   3. Creates the TeamMember bridge linking that User to the Company.
 *   4. Revalidates /admin/companies so the list updates immediately.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use server";

import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

// ── Shared result type (matches the pattern used across actions/) ──────────────

export type ActionResult = {
  success: boolean;
  message: string;
  data?: {
    companyId?: number;
    companyName?: string;
    adminEmail?: string;
    tempPassword?: string;
  };
  errors?: Partial<Record<"companyName" | "industry" | "adminName" | "adminEmail" | "website", string[]>>;
};

// ── Validation helpers ────────────────────────────────────────────────────────

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegisterPayload(fields: {
  companyName: string;
  industry: string;
  adminName: string;
  adminEmail: string;
  website: string;
}): ActionResult["errors"] | null {
  const errs: ActionResult["errors"] = {};

  if (!fields.companyName) errs.companyName = ["Company name is required."];
  else if (fields.companyName.length > 120) errs.companyName = ["Company name must be ≤ 120 characters."];

  if (!fields.industry) errs.industry = ["Industry is required."];

  if (!fields.adminName) errs.adminName = ["Admin name is required."];

  if (!fields.adminEmail) errs.adminEmail = ["Admin email is required."];
  else if (!EMAIL_RE.test(fields.adminEmail)) errs.adminEmail = ["Please enter a valid email address."];

  if (fields.website && !/^https?:\/\/.+/.test(fields.website)) {
    errs.website = ["Website must start with http:// or https://"];
  }

  return Object.keys(errs).length ? errs : null;
}

/** Generates a random 12-character alphanumeric temp password. */
function generateTempPassword(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  return Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

// ── registerNewCompany ────────────────────────────────────────────────────────

/**
 * Onboards a new Corporate Partner.
 *
 * FormData fields:
 *   companyName  — required
 *   industry     — required
 *   adminName    — required  (first recruiter's display name)
 *   adminEmail   — required  (will be their login email)
 *   website      — optional
 *   tier         — optional  (defaults to "STANDARD")
 */
export async function registerNewCompany(
  _prev: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const companyName = (formData.get("companyName") as string)?.trim() ?? "";
  const industry    = (formData.get("industry")    as string)?.trim() ?? "";
  const adminName   = (formData.get("adminName")   as string)?.trim() ?? "";
  const adminEmail  = (formData.get("adminEmail")  as string)?.trim().toLowerCase() ?? "";
  const website     = (formData.get("website")     as string)?.trim() ?? "";
  const tier        = (formData.get("tier")        as string)?.trim() || "STANDARD";

  // ── Field validation ──────────────────────────────────────────────────────
  const errors = validateRegisterPayload({ companyName, industry, adminName, adminEmail, website });
  if (errors) {
    return { success: false, message: "Please fix the highlighted fields.", errors };
  }

  // ── Duplicate email guard ─────────────────────────────────────────────────
  const existingUser = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (existingUser) {
    return {
      success: false,
      message: "A user account with that email already exists.",
      errors: { adminEmail: ["This email is already registered."] },
    };
  }

  // ── Persist ───────────────────────────────────────────────────────────────
  const tempPassword = generateTempPassword();
  const hashedPassword = await bcrypt.hash(tempPassword, 12);

  try {
    const { company, user } = await prisma.$transaction(async (tx) => {
      // 1. Create the company
      const company = await tx.company.create({
        data: {
          name:         companyName,
          industry,
          website,
          tier,
          contactEmail: adminEmail,
        },
      });

      // 2. Create the first recruiter user account
      const user = await tx.user.create({
        data: {
          name:     adminName,
          email:    adminEmail,
          password: hashedPassword,
          role:     "RECRUITER",
        },
      });

      // 3. Bridge: TeamMember links the user to the company
      await tx.teamMember.create({
        data: {
          name:      adminName,
          email:     adminEmail,
          role:      "ADMIN",        // first user gets ADMIN role within the company
          companyId: company.id,
          userId:    user.id,
        },
      });

      return { company, user };
    });

    revalidatePath("/admin/companies");

    return {
      success: true,
      message: `"${company.name}" has been onboarded. Share the temporary password with ${adminName}.`,
      data: {
        companyId:    company.id,
        companyName:  company.name,
        adminEmail:   user.email,
        tempPassword,           // returned once so the admin can copy it
      },
    };
  } catch (err: any) {
    // Prisma unique-constraint violation
    if (err?.code === "P2002") {
      return { success: false, message: "A record with these details already exists." };
    }
    console.error("[registerNewCompany]", err);
    return { success: false, message: "An unexpected error occurred. Please try again." };
  }
}
