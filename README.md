# Flow Mint — Landing Page

Tubecut-style dark landing page for **Flow Mint** (diagram-as-code studio), built with Next.js 14 + Tailwind CSS. Fully responsive.

## Run it

```powershell
pnpm install
pnpm dev
```

Open http://localhost:3000

Build:

```powershell
pnpm build
pnpm start
```

> Builds locally: if you get `&lt;Html&gt; should not be imported…`, run with `NODE_ENV=production` in the shell pointing to `pnpm build` (known Next 14 quirk).

## What's on the page

Adapted from the Tubecut reference layout, with Flow Mint content:

- **Hero** — "Fast. Safe. Simple." + ghost outline words + gradient `flowmint` pill, floating `Start / Live preview` chips, file-format chips (`.md` `SQL` `JSON` `SVG`), and a working **Prompt → Diagram** playground (preset tabs, editable prompt, generated node chain + code output).
- **Every. Single. Option.** — the 6 modes (Flowchart, Sequence, SQL → ERD, JSON Tree, Markdown, SVG) in a tubecut-style options panel.
- **Prompt. Generate. Finish.** — checkout-flow card with the signature lavender trim slider.
- **The things that make us unique** — 4 feature cards: Prompt to Diagram, SQL to ERD, Editor + Generator, Copy / Share / Export.
- **Studio showcase** — overlapping macOS-style app windows (like tubecut's screenshot stack) that collapse cleanly on mobile.
- **FAQ** — "What is Flow Mint?", offline rule engine / API keys, SQL → ERD, export quality, share links. Left heading + contact link, right Q&A column.
- Footer with a Product Hunt–style featured badge.

## Theme

Near-black `#050508` background, lavender gradient (`#c7d2fe → #a5b4fc → #8b7cf0 → #e9d5ff`), glass panels, purple ambient glows, ghost outlined headline words — matching the reference screenshot.

## Project structure

```
app/
  layout.tsx      fonts + metadata
  globals.css     theme, ghost text, gradients, reveal animation, trim slider
  page.tsx        all landing sections
components/
  Logo.tsx
  PromptPlayground.tsx   interactive hero demo (client)
  Reveal.tsx             scroll-reveal wrapper (client)
```
