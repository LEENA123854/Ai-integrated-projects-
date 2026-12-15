/**
 * Candidate Portal — Shell Layout
 * Fully responsive: sidebar hidden on mobile (hamburger in CandidateSidebar handles it)
 * ChatBot (Aria) floats bottom-right — student portal only
 */

import CandidateSidebar from "@/components/candidate/CandidateSidebar";
import CandidateHeader  from "@/components/candidate/CandidateHeader";
import ChatBot          from "@/components/layout/ChatBot";

export default function CandidateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[100dvh] bg-gray-50 overflow-hidden">
      {/* Sidebar — hidden on mobile, visible md+ */}
      <CandidateSidebar />
      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <CandidateHeader />
        <main
          className="flex-1 overflow-y-auto overscroll-contain"
          id="candidate-main"
          aria-label="Candidate content"
        >
          {children}
        </main>
      </div>

      {/* ── Floating AI Chatbot — Student Portal only ─────────────── */}
      <ChatBot />
    </div>
  );
}
