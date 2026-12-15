# TalentHub — Next.js Setup Guide

## Prerequisites

Before running the app, you need **Node.js v18+** installed on your machine.

### Install Node.js (if not installed)
Download from: https://nodejs.org/en/download (choose LTS version)

After installing, **open a new PowerShell / Command Prompt window** and verify:
```
node --version   # Should show v18.x or v20.x
npm --version    # Should show 9.x or 10.x
```

---

## Installation

Open PowerShell in `C:\Users\manut\Desktop\CPAS` and run:

```powershell
# 1. Install all dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open your browser to: **http://localhost:3000**

---

## Project Structure

```
CPAS/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    ← Root layout (dark theme)
│   │   ├── page.tsx                      ← Redirects → /dashboard
│   │   ├── globals.css                   ← Global styles + design tokens
│   │   └── (recruiter)/                  ← Route group (no URL segment)
│   │       ├── layout.tsx                ← Shell: Sidebar + Header
│   │       ├── dashboard/page.tsx        ← Main dashboard
│   │       ├── drive/
│   │       │   ├── postings/page.tsx
│   │       │   ├── pipeline/page.tsx
│   │       │   ├── interviews/page.tsx
│   │       │   └── offers/page.tsx
│   │       ├── ai/
│   │       │   ├── shortlists/page.tsx
│   │       │   └── assessments/page.tsx
│   │       ├── governance/
│   │       │   ├── bias/page.tsx
│   │       │   └── explainability/page.tsx
│   │       └── settings/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx               ← Collapsible nav sidebar
│   │   │   └── Header.tsx                ← Top bar (search, bell, avatar)
│   │   └── dashboard/
│   │       ├── MetricCard.tsx            ← KPI stat card
│   │       ├── PipelineBoard.tsx         ← Kanban board
│   │       └── AIFlagsPanel.tsx          ← Governance alerts
│   └── lib/
│       └── utils.ts                      ← cn(), formatNumber(), etc.
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```
