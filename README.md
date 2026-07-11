# MSME Financial Health Card — Frontend (standalone, working demo)

This is a **fully self-contained** frontend for the IDBI Innovate 2026 MSME Financial
Health Card project. It runs with **zero backend and zero API keys** — all scoring,
narrative generation, the AI Credit Copilot, and PDF-style memo export happen entirely
client-side in TypeScript, so it is guaranteed to work during your demo with no risk of
a dead Render/Supabase connection.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## What's inside

- **3 realistic MSME profiles** (Shree Balaji Hardware Store, Vinayak Trading Co.,
  Green Leaf Textiles) with internally-consistent mock GST/UPI/AA/EPFO-derived data
  — see `src/lib/mockData.ts`.
- **Deterministic 4-pillar scoring engine** (Revenue Stability, Compliance Health,
  Cash Flow Discipline, Formality/Payroll) with weight redistribution when a pillar's
  data source is unavailable — `src/lib/scoring.ts`.
- **Composite gauge + radar chart**, pillar breakdown table, risk/strength flags,
  underwriter narrative — all in `src/components/`.
- **AI Credit Copilot** — a chat panel grounded in the live score object. It's
  deterministic (no external API call), matching the "falls back to a data-only
  summary" behavior described in the original spec, so it always works offline.
- **Portfolio view** — summary cards, band-distribution bar chart, sortable MSME table.
- **What-If Scenario Simulator** — sliders that re-run the real scoring engine live.
- **Credit memo export** — opens a clean, print-formatted memo in a new tab; use your
  browser's "Save as PDF" in the print dialog (fires automatically on open).
- **OCEN-style JSON payload** panel with copy-to-clipboard.

## Wiring up a real backend later

Nothing here depends on a specific transport. If/when your Express backend (GST/UPI/AA/
EPFO adapters, real Anthropic-backed narrative, PDFKit memo) is ready, swap the calls in
`src/lib/scoring.ts`, `src/lib/copilot.ts`, and `src/lib/memo.ts` for `fetch()` calls to
your API — the component layer doesn't need to change since it only consumes the
`ScoreResult` / `Assessment` shapes already defined in `src/lib/types.ts`.

## Tech stack

React + TypeScript + Vite + Tailwind CSS + Recharts + lucide-react. No router, no state
library — two tabs (Assessment / Portfolio) managed with simple React state, intentionally
kept lean for reliability under deadline.
