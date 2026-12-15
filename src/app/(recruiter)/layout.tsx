import Sidebar from "@/components/layout/Sidebar";
import Header  from "@/components/layout/Header";
import RecruiterCopilot from "@/components/dashboard/RecruiterCopilot";

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    /*
     * Full-viewport flex container.
     * Sidebar is fixed-width; right side grows to fill.
     */
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* ── Left Sidebar (non-scrollable, fixed height) ──────────── */}
      <Sidebar />

      {/* ── Right Panel: Header + Scrollable Content ─────────────── */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Sticky top header */}
        <Header />

        {/* Main content area — scrollable */}
        <main
          className="flex-1 overflow-y-auto"
          id="main-content"
          aria-label="Main content"
        >
          {children}
        </main>
      </div>

      {/* ── AI Recruiter Copilot — floating, HR portal only ───────── */}
      <RecruiterCopilot />
    </div>
  );
}
