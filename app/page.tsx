import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import { Logo } from "@/components/Logo";
import Reveal from "@/components/Reveal";
import WorkflowCard from "@/components/WorkflowCard";

const STUDIO_URL = "https://flowmint-v1.vercel.app/";
const modes = ["Flowchart", "Sequence", "SQL → ERD", "JSON Tree", "Markdown", "SVG"];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink text-zinc-100">
      {/* ambient glow like tubecut */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden" aria-hidden>
        <div className="absolute left-1/2 top-[-320px] h-[560px] w-[min(860px,120vw)] -translate-x-1/2 rounded-full bg-lavender-glow/20 blur-[140px] animate-pulseGlow" />
        <div className="absolute left-[8%] top-40 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px]" />
        <div className="absolute right-[6%] top-64 h-72 w-72 rounded-full bg-fuchsia-400/10 blur-[100px]" />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_45%_at_50%_0%,black,transparent)]" aria-hidden />

      {/* ---------- header ---------- */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 pt-6 sm:px-8">
        <a href="#top" aria-label="Flow Mint home"><Logo /></a>
        <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="lavender-gradient inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-zinc-950 shadow-[0_10px_36px_rgba(139,124,240,.45)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:px-5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" /></svg>
          Open Studio
        </a>
      </header>

      <main id="top" className="relative z-10">
        {/* ---------- hero (tubecut style) ---------- */}
        <section className="px-5 pb-24 pt-14 text-center sm:px-8 sm:pt-20">
          <div className="mx-auto max-w-[68rem]">
            <Reveal>
              <div className="relative">
                <h1 className="mx-auto max-w-3xl text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                  <span className="block text-zinc-100">Fast. Safe. Simple.</span>
                  <span className="mt-1 flex flex-wrap items-baseline justify-center gap-x-3">
                    <span className="ghost-text select-none" aria-hidden>diagrams,</span>
                    <span className="lavender-text-gradient">without</span>
                    <span className="ghost-text select-none" aria-hidden>dots.</span>
                  </span>
                  <span className="mt-2 block text-zinc-100">the <span className="lavender-gradient mx-1 inline-block rounded-2xl px-4 py-1 text-zinc-950 shadow-[0_18px_60px_rgba(139,124,240,.55)]">flowmint</span> way</span>
                </h1>

                {/* floating labels, like tubecut's End/Start chips */}
                <span className="glass animate-float absolute -top-4 right-[4%] hidden rotate-[6deg] rounded-lg px-2.5 py-1 text-[10px] text-zinc-400 md:block" style={{ ["--r" as string]: "6deg" }} aria-hidden>Text → Diagram</span>
                <span className="glass animate-float-slow absolute bottom-2 left-[2%] hidden -rotate-[7deg] rounded-lg px-2.5 py-1 text-[10px] text-zinc-400 md:block" style={{ ["--r" as string]: "-7deg" }} aria-hidden>Live &nbsp;preview</span>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mx-auto mt-10 flex max-w-xl flex-col items-start gap-5 text-left sm:mx-0 sm:ml-auto sm:flex-row sm:items-center sm:gap-8 lg:mr-16">
                <div className="flex shrink-0 flex-wrap gap-2" aria-hidden>
                  {[".md", "SQL", "JSON", "SVG"].map((f, i) => (
                    <span key={f} className="glass rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-zinc-300" style={{ transform: `rotate(${(i - 1.5) * 5}deg) translateY(${i % 2 ? 4 : 0}px)` }}>{f}</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  No syntax tutoring. Write plain English — or drop in SQL, JSON or Markdown — and Flow Mint builds the diagram, trims the clutter, and exports it in the quality you actually want.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="lavender-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_16px_50px_rgba(139,124,240,.5)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:w-auto">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" /></svg>
                  Try Text to Diagram
                </a>
                <a href="#faq" className="inline-flex w-full items-center justify-center rounded-xl px-7 py-3.5 text-sm font-medium text-zinc-200 ring-1 ring-white/15 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lavender sm:w-auto">How it works</a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={280}>
            <div className="relative mx-auto mt-14 max-w-[74rem]">
              <div className="pointer-events-none absolute -inset-4 rounded-[36px] bg-lavender-glow/15 opacity-75 blur-3xl" aria-hidden />
              <div className="glass relative overflow-hidden rounded-[26px] p-2.5 shadow-[0_32px_100px_rgba(0,0,0,.65)] ring-1 ring-white/10 sm:rounded-[32px] sm:p-4">
                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden />
                <div className="relative overflow-hidden rounded-[18px] bg-ink ring-1 ring-white/10 sm:rounded-[20px]">
                  <Image
                    src="/flowmint-showcase.jpg"
                    alt="Flow Mint diagram showcase featuring SQL to ERD, Mermaid Editor, Prompt to Flowchart, Export Formats, Sequence Diagram, and Flow Mint Studio"
                    width={1344}
                    height={756}
                    priority
                    className="block h-auto w-full select-none object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_48px_rgba(5,5,8,0.55)]" aria-hidden />
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------- every single option ---------- */}
        <section id="every-option" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <Reveal>
              <div className="relative mx-auto max-w-md">
                <div className="glass rounded-2xl p-5">
                  {[
                    { left: "MERMAID", right: "flowchart TD", note: "→ flowchart" },
                    { left: "SQL", right: "CREATE TABLE …", note: "→ ERD" },
                    { left: "JSON", right: "{ API spec }", note: "→ tree" },
                    { left: "MARKDOWN", right: "```mermaid", note: "→ live doc" },
                  ].map((r) => (
                    <div key={r.left} className="flex items-center justify-between gap-3 border-b border-white/8 py-3 text-xs last:border-0 sm:text-sm">
                      <span className="font-mono text-zinc-400">{r.left}</span>
                      <span className="truncate font-mono text-[11px] text-zinc-500 sm:text-xs">{r.right}</span>
                      <span className="shrink-0 rounded-md bg-white/6 px-2 py-1 font-mono text-[10px] text-lavender-light ring-1 ring-white/10">{r.note}</span>
                    </div>
                  ))}
                </div>
                <span className="glass animate-float absolute -right-4 -top-6 rotate-[8deg] rounded-lg px-2.5 py-1 font-mono text-[10px] text-zinc-300 sm:-right-8" style={{ ["--r" as string]: "8deg" }} aria-hidden>6 modes</span>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Every. Single. <span className="text-zinc-500">Option.</span></h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Six diagram modes, one editor. Flowcharts, sequence diagrams, SQL-to-ERD, JSON trees, live Markdown and raw SVG — each rendered safely, each exportable.
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {modes.map((m) => (
                    <li key={m} className="rounded-full bg-white/5 px-3.5 py-1.5 text-xs text-zinc-300 ring-1 ring-white/10">{m}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- slice cut finish ---------- */}
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <Reveal>
              <div className="md:order-1">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Prompt. Generate. <span className="text-zinc-500">Finish.</span></h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                  You describe the system in plain words — add a check before the database save, branch on invalid input — and Flow Mint slices it into the right shapes for you.
                </p>
                <p className="mt-4 flex items-center gap-2 text-sm text-zinc-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden /> Built-in AI included — generates in seconds.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="md:order-2">
                <WorkflowCard studioUrl={STUDIO_URL} />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- centralized workflow ---------- */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 text-center sm:px-8 sm:py-24">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need,<br /><span className="text-zinc-500">centralized</span> in one place</h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-400 sm:text-base">Existing diagram tools brought together in one clean workspace — no jumping between tabs.</p>
          </Reveal>
          <div className="mt-12 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <path d="M13 2L4.5 13.5H11L9.5 22 19 10h-6.5L13 2z" />,
                title: "Prompt to Diagram",
                body: "Plain English in, flowchart / sequence / ERD out — generated in seconds with built-in AI.",
              },
              {
                icon: (
                  <>
                    <ellipse cx="12" cy="5" rx="7" ry="3" />
                    <path d="M5 5v14c0 1.66 3.13 3 7 3s7-1.34 7-3V5M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
                  </>
                ),
                title: "SQL to ERD",
                body: "Paste CREATE TABLE scripts and get a clean schema with crow's-foot relations.",
              },
              {
                icon: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
                title: "Editor + Generator",
                body: "Generate from words, then refine directly in the code editor — both creation and editing together.",
              },
              {
                icon: <path d="M12 3v12m0-12l-4 4m4-4l4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />,
                title: "Import, Share, Export",
                body: "Open files or GitHub repos, share via a self-contained URL link, or export PNG, SVG, and PDF.",
              },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <article className="glass group h-full rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-lavender/40 hover:bg-white/[0.06]">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-lavender/15 text-lavender-light ring-1 ring-lavender/30 shadow-[0_0_24px_rgba(139,124,240,.18)] transition duration-300 group-hover:bg-gradient-to-br group-hover:from-[#c7d2fe] group-hover:via-[#a5b4fc] group-hover:to-[#8b7cf0] group-hover:text-zinc-950 group-hover:ring-transparent group-hover:shadow-[0_10px_28px_rgba(139,124,240,.45)]">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{f.icon}</svg>
                  </span>
                  <h3 className="mt-5 text-base font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- studio showcase (overlapping windows) ---------- */}
        <section id="studio" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-28">
          <Reveal>
            <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">One studio.<br /><span className="text-zinc-500">Every diagram.</span></h2>
          </Reveal>
          <Reveal delay={140}>
            <div className="relative mx-auto mt-14 max-w-4xl">
              <div className="glass absolute -left-4 top-10 hidden w-[46%] rotate-[-3deg] rounded-2xl p-4 opacity-70 lg:block" aria-hidden>
                <WindowBar title="PromptDiagramModal" dots />
                <div className="mt-4 space-y-2 font-mono text-[11px] text-zinc-500">
                  <p>“user logs in, if invalid show error…”</p><p className="text-lavender-light">→ flowchart · 5 nodes</p>
                </div>
              </div>
              <div className="glass absolute -right-4 top-16 hidden w-[42%] rotate-[3deg] rounded-2xl p-4 opacity-70 lg:block" aria-hidden>
                <WindowBar title="ExportModal" dots />
                <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[11px] text-zinc-400">
                  <span className="rounded-lg bg-white/8 py-2 ring-1 ring-white/10">PNG</span>
                  <span className="rounded-lg bg-white/8 py-2 ring-1 ring-white/10">SVG</span>
                  <span className="rounded-lg bg-white/8 py-2 ring-1 ring-white/10">PDF</span>
                </div>
              </div>

              <div className="glass relative rounded-2xl shadow-[0_40px_120px_rgba(0,0,0,.6)]">
                <WindowBar title="Flow Mint — Trim and Generate Diagrams" dots className="border-b border-white/10 px-4 py-3" />
                <div className="p-5 text-center sm:p-8">
                  <div className="flex justify-center"><Logo size="lg" /></div>
                  <h3 className="mt-6 text-xl font-semibold sm:text-2xl">Take diagramming the-hard-way, <span className="lavender-text-gradient">gone.</span></h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-zinc-400">Describe it, paste your SQL, or drop a file — Flow Mint renders it live, in high quality.</p>
                  <div className="mx-auto mt-6 flex max-w-md items-center gap-2 rounded-xl bg-black/40 px-4 py-3 text-left font-mono text-[11px] text-zinc-500 ring-1 ring-white/10 sm:text-xs">
                    <span className="truncate">“checkout → if payment fails, refund and notify”</span>
                    <span className="ml-auto shrink-0 text-lavender" aria-hidden>⌘↵</span>
                  </div>
                  <a href={STUDIO_URL} target="_blank" rel="noopener noreferrer" className="lavender-gradient mt-5 inline-flex items-center gap-2 rounded-xl px-8 py-3 text-sm font-semibold text-zinc-950 shadow-[0_14px_44px_rgba(139,124,240,.5)] transition hover:brightness-110">Generate my diagram</a>
                  <p className="mt-3 text-[11px] text-zinc-600">Ctrl+Enter to re-render · Ctrl+S to save · drag &amp; drop files anywhere</p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
            <Reveal>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Frequently asked<br /><span className="text-zinc-500">questions</span></h2>
                <p className="mt-5 text-sm leading-relaxed text-zinc-400">
                  <a href="mailto:calvintakasi@outlook.com" className="font-medium text-lavender-light underline decoration-lavender/40 underline-offset-4 hover:text-white">Contact us</a> if you have any more questions.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <FaqAccordion
                items={[
                  {
                    question: "What is Flow Mint?",
                    answer:
                      "Flow Mint is a diagram-as-code studio. You write Markdown, Mermaid, SQL, JSON or plain English, and it renders a live preview you can export and share. Unlike a plain viewer, it also generates diagrams from your words — no syntax memorising required.",
                  },
                  {
                    question: "Do I need an API key for Text to Diagram?",
                    answer:
                      "No. Flow Mint includes built-in AI out of the box — describe a flow, API sequence or SQL schema in plain English and it generates your diagram in seconds, with no login or API key setup required.",
                  },
                  {
                    question: "How do I turn SQL into an ERD?",
                    answer:
                      "Pick SQL to ERD mode, paste your CREATE TABLE script (or drop the .sql file onto the window), and Flow Mint parses tables, primary keys and foreign keys into a clean crow's-foot ERD.",
                  },
                  {
                    question: "My diagram looks broken in an export. What should I do?",
                    answer:
                      "Most exports at 720p-equivalent sizes are tiny by design — export PNG at 2× or SVG for a crisp result. If a preview looks off, press Ctrl+Enter to force a re-render, and check the friendly error hint under the pane.",
                  },
                  {
                    question: "Can I share a diagram with a link?",
                    answer:
                      "Yes. Share Link packs your mode, content and theme into the URL itself — no account, no server copy. Anyone opening it gets the exact same diagram, ready to fork.",
                  },
                ]}
              />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto max-w-6xl px-5 pb-28 pt-8 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <Logo size="sm" />
          <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <svg width="14" height="14" viewBox="0 0 24 24" className="shrink-0 drop-shadow-[0_0_8px_rgba(139,124,240,0.6)]" aria-hidden>
              <defs>
                <linearGradient id="gemini-lavender" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c7d2fe" />
                  <stop offset="45%" stopColor="#a5b4fc" />
                  <stop offset="80%" stopColor="#8b7cf0" />
                  <stop offset="100%" stopColor="#e9d5ff" />
                </linearGradient>
              </defs>
              <path d="M12 2C12.7 7.3 16.7 11.3 22 12C16.7 12.7 12.7 16.7 12 22C11.3 16.7 7.3 12.7 2 12C7.3 11.3 11.3 7.3 12 2Z" fill="url(#gemini-lavender)" />
            </svg>
            <span>Crafted &amp; developed by</span>
            <a
              href="https://github.com/amirvishwas"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-lavender-light underline decoration-lavender/40 underline-offset-4 transition hover:text-white"
            >
              @amirvishwas
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function WindowBar({ title, className = "" }: { title: string; dots?: boolean; className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="flex gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" /><span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" /><span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
      </span>
      <span className="truncate text-[11px] text-zinc-500">{title}</span>
    </div>
  );
}
