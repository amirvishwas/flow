"use client";

import { useState } from "react";

type WorkflowMode = "flowchart" | "erd" | "github";

const WORKFLOWS: {
  id: WorkflowMode;
  label: string;
  modeLabel: string;
  timing: string;
  prompt: string;
}[] = [
  {
    id: "flowchart",
    label: "Flowchart",
    modeLabel: "Flowchart",
    timing: "1.4s",
    prompt: "User logs in → validate in DB → if valid open dashboard else show error",
  },
  {
    id: "erd",
    label: "SQL → ERD",
    modeLabel: "SQL to ERD",
    timing: "1.1s",
    prompt: "CREATE TABLE users, orders, payments with primary & foreign keys",
  },
  {
    id: "github",
    label: "GitHub Repo",
    modeLabel: "Architecture",
    timing: "2.3s",
    prompt: "github.com/vercel/nextjs-subscription-payments",
  },
];

/**
 * Interactive preview card demonstrating Flow Mint's Prompt -> Diagram -> Export flow.
 */
export default function WorkflowCard({ studioUrl }: { studioUrl: string }) {
  const [activeId, setActiveId] = useState<WorkflowMode>("flowchart");
  const current = WORKFLOWS.find((w) => w.id === activeId) ?? WORKFLOWS[0];

  return (
    <div className="glass relative overflow-hidden rounded-2xl p-4 sm:p-6">
      <div className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-lavender-glow/20 blur-3xl" aria-hidden />

      {/* Top mode switcher + live status */}
      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Flow Mint workflow previews">
          {WORKFLOWS.map((w) => {
            const selected = w.id === activeId;
            return (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(w.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  selected
                    ? "lavender-gradient text-zinc-950 shadow-[0_6px_20px_rgba(139,124,240,.4)]"
                    : "bg-white/5 text-zinc-400 ring-1 ring-white/10 hover:bg-white/10 hover:text-zinc-200"
                }`}
              >
                {w.label}
              </button>
            );
          })}
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300 ring-1 ring-emerald-400/25">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
          {current.timing}
        </span>
      </div>

      {/* Prompt bar */}
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-black/45 px-3.5 py-2.5 text-left ring-1 ring-white/10">
        <svg className="h-3.5 w-3.5 shrink-0 text-lavender" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />
        </svg>
        <p className="truncate font-mono text-[11px] text-zinc-300">{current.prompt}</p>
      </div>

      {/* Diagram canvas mimicking Flow Mint Preview: Dark */}
      <div className="relative mt-4 rounded-xl border border-white/10 bg-[#0a0a12] px-3 py-5 sm:px-4 sm:py-6">
        {activeId === "flowchart" && (
          <div className="flex flex-col items-center gap-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <span className="rounded-lg bg-white/8 px-3 py-1.5 text-zinc-200 ring-1 ring-white/15">Login page</span>
              <span className="text-lavender" aria-hidden>→</span>
              <span className="rounded-lg bg-white/8 px-3 py-1.5 text-zinc-200 ring-1 ring-white/15">Validate DB</span>
            </div>
            <span className="h-4 w-px bg-lavender/50" aria-hidden />
            <span className="rounded-lg border border-lavender/50 bg-lavender/15 px-3.5 py-1.5 font-medium text-lavender-light">
              Valid?
            </span>
            <div className="mt-1 grid w-full max-w-xs grid-cols-2 gap-3 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[10px] text-emerald-300">Yes ↓</span>
                <span className="lavender-gradient w-full rounded-lg px-2.5 py-1.5 font-semibold text-zinc-950">
                  Dashboard ✓
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-[10px] text-rose-300">No ↓</span>
                <span className="w-full rounded-lg bg-rose-500/10 px-2.5 py-1.5 text-rose-200 ring-1 ring-rose-400/25">
                  Show error
                </span>
              </div>
            </div>
          </div>
        )}

        {activeId === "erd" && (
          <div className="grid grid-cols-1 items-stretch gap-2 text-left font-mono text-[11px] min-[440px]:grid-cols-3 min-[440px]:text-[10px]">
            {[
              { name: "users", cols: ["PK id", "email", "name"] },
              { name: "orders", cols: ["PK id", "FK user_id", "total"] },
              { name: "payments", cols: ["PK id", "FK order_id", "amount"] },
            ].map((table) => (
              <div key={table.name} className="overflow-hidden rounded-lg bg-white/[0.04] ring-1 ring-white/15">
                <div className="border-b border-white/10 bg-lavender/15 px-2.5 py-1 font-semibold text-lavender-light">
                  {table.name}
                </div>
                <div className="space-y-1 px-2.5 py-2 text-zinc-400">
                  {table.cols.map((c) => (
                    <div key={c} className="truncate">{c}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeId === "github" && (
          <div className="flex flex-col items-center gap-3 text-xs">
            <span className="rounded-lg bg-white/8 px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 ring-1 ring-white/15">
              Next.js App Router
            </span>
            <span className="h-3 w-px bg-lavender/50" aria-hidden />
            <div className="grid w-full grid-cols-1 gap-2 text-center text-[11px] min-[420px]:grid-cols-3">
              <span className="rounded-lg bg-white/6 px-2 py-2 text-zinc-300 ring-1 ring-white/12">API Routes</span>
              <span className="rounded-lg bg-lavender/15 px-2 py-2 font-medium text-lavender-light ring-1 ring-lavender/35">Auth + Stripe</span>
              <span className="rounded-lg bg-white/6 px-2 py-2 text-zinc-300 ring-1 ring-white/12">Supabase DB</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom status + export/share actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-mono text-zinc-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
          {current.modeLabel} · Rendered OK
        </span>
        <div className="flex items-center gap-1.5">
          {["PNG", "SVG", "PDF"].map((fmt) => (
            <span key={fmt} className="rounded-md bg-white/6 px-2 py-0.5 font-mono text-[10px] text-zinc-400 ring-1 ring-white/10">
              {fmt}
            </span>
          ))}
          <a
            href={studioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 rounded-md bg-lavender/15 px-2.5 py-0.5 font-medium text-lavender-light ring-1 ring-lavender/30 transition hover:bg-lavender hover:text-zinc-950"
          >
            Try live →
          </a>
        </div>
      </div>
    </div>
  );
}
