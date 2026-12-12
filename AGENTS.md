# Vasu Website Agent Guide

`.specify/memory/constitution.md` is law for `vasu-website/`; if this guide disagrees, follow the constitution.

## Architecture
- **Multi-Page Static Site (TypeScript + CSS + Vite):** Each route is a standalone, fully crawlable `.html` file (`index.html`, `features.html`, `why-us.html`, `manifesto.html`, `download.html`) whose static HTML contains all copy, headings, and JSON-LD structured data for search engines and AI agents.
- **Progressive TypeScript Enhancement (`src/`):**
  - `src/lib/solarClock.ts` — Offline browser timezone & solar/lunar lighting calculation.
  - `src/components/ambientLightCanvas.ts` — Full-bleed live sunlight/moonlight canvas (1 random design per session via `sessionStorage`).
  - `src/components/siteChrome.ts` — Hydrates shared navbar active state, live sky pill, fixed bottom desktop keybar (`1–4`, `D`, `L`), and keyboard navigation.
  - `src/components/transcriptDemo.ts` — Hydrates the interactive Read & Cut demo on Home.
  - `src/styles/vasu.css` — Shared Vasu DLS tokens, frosted sheet layout, and mobile-responsive rules.
- **GEO & SEO (`public/`):** `llms.txt`, `robots.txt`, and `sitemap.xml` stay in lockstep with all HTML pages.

## Non-Negotiable Rules
1. **Never disclose implementation details** in public copy, HTML, JSON-LD, or `llms.txt` (no programming languages, frameworks, AI models, or cloud providers).
2. **HTML-First Crawlability:** Never move primary page copy into JS-only rendering; every HTML page must be 100% readable with JavaScript disabled.
3. **Replace = Delete:** Delete unused HTML pages, components, and CSS rules in the same commit.
4. **Verification Gate:** `npm --prefix vasu-website run build` (`tsc --noEmit && vite build`) must exit `0`.

## Behavioral Guidelines
- **On pushback:** When the user challenges your work, evaluate the feedback on its merits. If your reasoning still holds, defend it. If you're unsure, investigate further. If you were wrong, acknowledge the specific mistake and correct it.
- **On blockers:** If your chosen approach creates an obstacle causing you to stop or pause work, change your approach within the task scope and continue unless the user's instructions, an applicable policy, or a genuine technical dependency independently requires that condition.
- **On long runs:** During ongoing work, aim to send a brief commentary update roughly every 60 seconds. Send the update at a natural time after the step you are working on. Then carry on with the task.
