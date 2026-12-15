import { redirect } from "next/navigation";

/**
 * /interview-prep — Interview Prep has moved to the Student Portal.
 * Redirect anyone who lands here directly.
 */
export default function InterviewPrepRedirectPage() {
  redirect("/candidate/prep");
}
