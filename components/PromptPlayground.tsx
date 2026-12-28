"use client";
import { useState } from "react";

const presets = [
  {
    id: "login",
    label: "Login flow",
    prompt: "User enters credentials → validate → if invalid show error, else open dashboard",
    nodes: ["Start", "Enter credentials", "Valid?", "Dashboard ✓"],
    branch: "Invalid → error",
    code: "flowchart TD\n  A[Start] --> B[Enter credentials]\n  B --> C{Valid?}\n  C -- No --> E[Show error]\n  C -- Yes --> D[Dashboard ✓]",
  },
  {
    id: "erd",
    label: "Database ERD",
    prompt: "Students (id, name) takes many Courses (id, code) through Enrollments",
    nodes: ["students", "enrollments", "courses"],
    branch: "PK / FK resolved",
    code: "CREATE TABLE students (id INT PRIMARY KEY …);\nCREATE TABLE enrollments (\n  student_id INT REFERENCES students(id));",
  },
  {
    id: "seq",
    label: "API sequence",
    prompt: "Client ->> API: login\nAPI ->> DB: verify\nDB -->> API: ok",
    nodes: ["Client", "API", "Database"],
    branch: "200 OK",
    code: "sequenceDiagram\n  Client->>API: login\n  API->>DB: verify",
  },
] as const;

export default function PromptPlayground() {
  const [active, setActive] = useState<(typeof presets)[number]>(presets[0]);
  const [typed, setTyped] = useState<string>(presets[0].prompt);

  const pick = (p: (typeof presets)[number]) => { setActive(p); setTyped(p.prompt); };

  return (
    <div className="glass relative overflow-hidden rounded-2xl p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lavender-glow/25 blur-3xl" aria-hidden />
      <div className="relative">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Prompt presets">
          {presets.map((p) => (
            <button key={p.id} role="tab" aria-selected={active.id === p.id} onClick={() => pick(p)}
              className={`rounded-full px-3.5 py-2 text-xs font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender sm:text-sm ${active.id === p.id ? "lavender-gradient text-zinc-950 shadow-[0_8px_30px_rgba(139,124,240,.45)]" : "bg-white/5 text-zinc-300 ring-1 ring-white/10 hover:bg-white/10"}`}>
              {p.label}
            </button>
          ))}
        </div>

        <label className="mt-5 block text-left text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">Your prompt</label>
        <textarea value={typed} onChange={(e) => setTyped(e.target.value)} rows={3}
          className="mt-2 w-full resize-none rounded-xl bg-black/40 px-4 py-3 text-sm leading-relaxed text-zinc-100 ring-1 ring-white/10 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-lavender/70"
          placeholder="Describe a flow, a system, or a schema…" aria-label="Example prompt" />

        {/* generated diagram preview */}
        <div className="relative mt-5 rounded-xl border border-white/10 bg-[#0a0a12] px-4 pb-14 pt-8" aria-live="polite">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
            {active.nodes.map((n, i) => (
              <span key={n} className="flex items-center gap-2">
                <span className={`rounded-lg px-3 py-2 text-xs font-medium sm:text-sm ${i === active.nodes.length - 1 ? "lavender-gradient text-zinc-950" : "bg-white/8 text-zinc-100 ring-1 ring-white/15"}`}>{n}</span>
                {i < active.nodes.length - 1 && <span className="text-lavender" aria-hidden>→</span>}
              </span>
            ))}
          </div>
          <p className="mt-3 text-center text-[11px] text-zinc-500">{active.branch}</p>
          {/* prompt slider, echoing tubecut's trim slider */}
          <div className="absolute inset-x-6 bottom-4" aria-hidden>
            <div className="trim-track relative h-[3px] rounded-full">
              <div className="trim-fill absolute left-[8%] right-[16%] top-0 h-[3px] rounded-full" />
              <span className="handle absolute -top-[7px] left-[8%]" />
              <span className="handle absolute -top-[7px] right-[16%]" />
            </div>
          </div>
          <button type="button" aria-label="Generate diagram" onClick={() => pick(active)}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition hover:bg-lavender hover:text-zinc-950">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M6 4l14 8-14 8z" /></svg>
          </button>
        </div>

        <pre className="mt-4 overflow-x-auto rounded-xl bg-black/50 p-4 text-left font-mono text-[11px] leading-relaxed text-lavender-light/90 ring-1 ring-white/10 sm:text-xs">{active.code}</pre>
      </div>
    </div>
  );
}
