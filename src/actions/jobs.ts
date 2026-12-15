/**
 * actions/jobs.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Server Actions for Job Posting management.
 *
 * "use server" marks every exported function in this module as a Server Action.
 * Next.js will create a secure POST endpoint for each one automatically.
 * ─────────────────────────────────────────────────────────────────────────────
 */

"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";

// ── Types ─────────────────────────────────────────────────────────────────────

export type ActionState = {
  success: boolean;
  message: string;
  errors?: {
    title?: string[];
    description?: string[];
  };
};

// ── createJobPosting ──────────────────────────────────────────────────────────

/**
 * Creates a new job posting in the database.
 *
 * Called directly from the <CreateJobForm> via the form's `action` attribute.
 * Returns an ActionState so the client can show success/error feedback.
 *
 * @param _prevState  - Previous state (required by useFormState signature)
 * @param formData    - Native FormData from the browser form submission
 */
export async function createJobPosting(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  // ── 1. Extract & coerce fields ──────────────────────────────────────────
  const title       = (formData.get("title") as string | null)?.trim() ?? "";
  const description = (formData.get("description") as string | null)?.trim() ?? "";

  // ── 2. Validate ─────────────────────────────────────────────────────────
  const errors: ActionState["errors"] = {};

  if (!title) {
    errors.title = ["Job title is required."];
  } else if (title.length > 120) {
    errors.title = ["Job title must be 120 characters or fewer."];
  }

  if (!description) {
    errors.description = ["Description is required."];
  } else if (description.length < 20) {
    errors.description = ["Description must be at least 20 characters."];
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, message: "Please fix the errors below.", errors };
  }

  // ── 3. Persist ──────────────────────────────────────────────────────────
  try {
    await prisma.job.create({
      data: {
        title,
        description,
        openings:  Number(formData.get("openings")),
        companyId: Number(formData.get("companyId")),
      },
    });
  } catch (err) {
    console.error("[createJobPosting] Database error:", err);
    return {
      success: false,
      message: "Failed to save the job posting. Please try again.",
    };
  }

  // ── 4. Revalidate so the postings list refreshes automatically ──────────
  revalidatePath("/drive/postings");

  return { success: true, message: "Job posting created successfully!" };
}
