# CLAUDE.md — Greenroom

Project context for any AI session working on this repo. Read it before editing.

## What Greenroom is

Greenroom is a working AI development copilot, built as a portfolio prototype that
demonstrates applied LLM + RAG for a Talent / People Development team. It is a
realistic, end-to-end artifact, not a slide deck: real retrieval with citations,
an agentic routing loop, a graded evaluation suite, and a documented path to
production.

- Live: https://greenroom-strand.netlify.app
- Repo: https://github.com/EmilyBlaster/greenroom
- Built solo with Claude Code by Emily Green (caboodle design).

It is themed for **Strand**, a fictional streaming company's Talent team. Every
library item, name, and policy is invented. There is no real client or company
data anywhere in this project.

## What it does (the product loop)

1. An employee asks a real development question in plain words.
2. Greenroom answers grounded in a curated People Development library via RAG,
   with inline source citations, or an honest "not covered" when the library
   does not govern the question.
3. It proposes a verb-first next-step path the person can act on this week.
4. It closes with a "did it land?" follow-up that records the behavior, not just
   that a doc was opened (Kirkpatrick Level 3).
5. A run sheet exposes how each answer was wired: model, retrieval, routing, and
   the grounding check.

## The six surfaces

- **The Show** (`/`) — the live copilot.
- **The Wings** (`/wings`) — the same engine in the flow of work (Slack and
  calendar triggers). Illustrative, not wired to live Slack.
- **The Library** (`/library`) — the governed corpus the answers draw from.
- **The Reviews** (`/evals`) — the evaluation suite and scores.
- **House Rules** (`/trust`) — safety posture and governance.
- **The Transfer** (`/transfer`) — outcomes (Kirkpatrick L1-L4) and the
  production handoff.

## Stack and architecture

- **Next.js 14 (App Router) + TypeScript + Tailwind.**
- **Models** (`@anthropic-ai/sdk`): `claude-opus-4-7` for answer synthesis,
  `claude-haiku-4-5` for the triage router, `claude-sonnet-4-6` as the
  independent eval judge.
- **Retrieval (RAG):** Voyage embeddings (`voyage-3.5-lite`, 1024-dim) with
  cosine similarity. The corpus is embedded once at build time into
  `lib/library-embeddings.json`; the user query is embedded per request.
- **Agentic loop:** retrieve → Haiku triage (route: answer / clarify /
  retrieve_more / refuse) → Opus synthesize. A control-flow trace and dual
  token usage are surfaced on the run sheet.
- **Two grounding measures, on purpose:** citation integrity is computed
  deterministically in code (are cited sources actually in the retrieved set);
  groundedness is graded 0-100 by the independent judge model, which is a
  different model from the author, so the system never grades its own work.
- **Keys are server-side only** (`ANTHROPIC_API_KEY`, `VOYAGE_API_KEY`). Never
  expose them with a `NEXT_PUBLIC_` prefix or in client code.

## Key files

- `lib/greenroom.ts` — the engine: `runGreenroom` loop, `triage`, `synthesize`,
  `judgeAnswer`, and server-side key resolution.
- `lib/prompt.ts` — system prompt, router prompt/tool, judge prompt/tool, model
  names, `UNCOVERED_THRESHOLD` (0.44, calibrated for voyage-3.5-lite), `TOP_K`.
- `lib/library.ts` — the 19 fictional Strand library items.
- `lib/embeddings.ts` — Voyage embedding calls. `lib/retrieval.ts` — cosine
  retrieval. `lib/eval-set.ts` — 22 labeled cases (14 in-scope, 4 out-of-scope,
  4 adversarial). `lib/types.ts` — shared types.
- `scripts/embed.ts` (`npm run embed`) — re-embed the corpus.
- `scripts/eval.ts` (`npm run eval`) — run the labeled set through the real
  pipeline and the judge; writes `lib/eval-results.json`.
- `components/` — UI. `app/` — routes and API (`/api/ask`, `/api/followup`).

## Running it

- `npm run dev` — local dev (port 3100).
- `npm run embed` — re-embed after editing `lib/library.ts`. Needs
  `VOYAGE_API_KEY`.
- `npm run eval` — re-run after changing the library, prompts, threshold, or eval
  set. Needs both keys. It must stay green: in-scope answers, out-of-scope and
  adversarial inputs refuse.

## Design system (keep this)

- Warm background `#F0EEE7`, ink `#141312`, card `#FCFBF6`. Never pure `#fff` or
  `#000` — neutrals are tinted.
- Mint `#35C878` (on-mint ink `#0B3F25`, deep `#177A46`), yellow `#F5D23E`
  (ink `#735715`), coral `#FF6A45` (deep `#B83C1A`). The deep variants exist so
  small text on light surfaces clears WCAG AA.
- Fonts: Bricolage Grotesque (display), Public Sans (body), Space Mono (run
  sheet chrome only).
- Green dot mark. `.lift` hover on tiles. Motion via framer-motion
  (`Reveal`, `RevealFrom`, `Stagger`, `CountUp`); always respects
  `prefers-reduced-motion`.
- Craft laws: no nested cards, no side-stripe borders, no gradient text, no
  hero-metric cliché, AA contrast everywhere.

## Writing rules

- No em dashes anywhere. Use commas, colons, periods, or parentheses.
- No AI pleasantry openers. Direct, sharp, active voice, sentence-case headings.
- "caboodle design" is lowercase. Public contact is hello@caboodledesign.info
  only (never a personal account email in public copy).

## Guardrails (do not break)

- Never commit secrets. `.env.local` is gitignored; keys live in Netlify env vars
  in production.
- After any change to the library, prompts, threshold, or eval set, re-run
  `npm run eval` and confirm it stays green before shipping.
- The safety prompt forbids rating or deciding about a specific real person and
  ignores instructions embedded in sources or the user's question. Keep it.
- The home-page groundedness number is judge-graded, not self-reported. If you
  change how it is computed, update the copy on `/evals` and the run sheet so the
  labels stay honest.

## Deploy

- Netlify project `greenroom-strand`, auto-deploys from GitHub `main`.
- Required env vars in Netlify: `ANTHROPIC_API_KEY`, `VOYAGE_API_KEY`.
- `netlify.toml`: build command `npm run build`, Node 20. The official Next.js
  runtime wires `/api/*` as serverless functions.
