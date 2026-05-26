# Greenroom

A working AI development copilot for a Talent team, built as a portfolio
prototype. An employee describes a real development moment in plain language.
Greenroom answers from a curated People Development library using retrieval
(RAG) with citations, lays out a verb-first next-step path, and follows up to
capture whether the step actually landed.

Strand is a fictional global streaming company. The library is illustrative.
The retrieval and the model calls are real.

## What it does

- **Ask in plain language.** One free-text input, no catalog browsing.
- **Grounded, cited answer.** Retrieval over embeddings ranks the library; the
  answer uses only what the retrieved sources support and shows them. When the
  library does not cover the question, Greenroom says so instead of inventing.
- **A verb-first next-step path.** An ordered set of behaviors to do, each tied
  to a real library resource with a one-line why.
- **A "did it land?" loop.** After a step, Greenroom asks whether it worked. The
  answer routes the next suggestion and is recorded as behavior evidence
  (Kirkpatrick L3), not just content opened.
- **A "how it's wired" panel.** A collapsible panel showing the retrieved
  sources and scores, the model, token usage, and a server-side groundedness
  check. This is the Talent-team-facing proof of the architecture.

Five surfaces, named for the theatre metaphor:

- **The Show** (`/`) — the copilot itself. Ask, get a grounded answer with
  sources, a verb-first running order, and a did-it-land loop. The answer is
  routed by a cheap model (Haiku) that can answer, refine-and-retry retrieval,
  ask a clarifying question, or refuse, before the expensive synthesis runs.
- **The Wings** (`/wings`) — Greenroom in the flow of work. An interactive
  Slack-style thread whose nudge calls the real engine and returns a grounded
  prep inline; the chrome is simulated, the answer is a real call.
- **The Reviews** (`/evals`) — the evaluation suite: graded against a
  hand-labeled set (retrieval hit-rate, refusal accuracy, groundedness,
  citation integrity, latency), plus an independent judge model scoring answer
  quality and a red-team / adversarial pass, all through the real pipeline.
- **House Rules** (`/trust`) — the guardrails and responsible-AI posture: stays
  in the governed library, refuses rather than guesses, cites only what it
  retrieved, collects no PII, never rates people.
- **The Transfer** (`/transfer`) — outcomes and production: a Kirkpatrick
  L1-L4 measurement framework (L3 behavior is the live signal), the session's
  captured evidence, and the prototype-to-production handoff.

## How it is wired

```
employee question
   -> embed query (all-MiniLM-L6-v2, local)
   -> cosine similarity over precomputed library vectors -> top-k sources
   -> below threshold? refuse without a model call (no hallucination)
   -> otherwise: Claude (claude-opus-4-7) grounded, cite-your-sources prompt
        - structured output via tool use
        - stable system prompt cached (prompt caching)
   -> server-side groundedness check: are the cited ids actually in the
      retrieved set? (the model cannot grade its own work)
   -> answer + citations + verb-first path + eval signal
```

The Claude key is read server-side only, inside the API routes
(`app/api/ask`, `app/api/followup`). It is never exposed to the browser and
never uses a `NEXT_PUBLIC_` prefix.

## Setup

```bash
npm install

# 1. Precompute the library embeddings (first run downloads the embedding
#    model, ~25MB, and caches it locally).
npm run embed

# 2. Add your key. Copy the template, then paste a DEDICATED Anthropic key
#    with a low spend cap. .env.local is gitignored and never leaves your
#    machine.
cp .env.local.example .env.local
#    edit .env.local -> ANTHROPIC_API_KEY=sk-ant-...

# 3. Run it.
npm run dev
```

Open the port printed in the terminal (default 3000).

A demo session costs cents: small corpus, short answers, capped output tokens,
and a cached system prompt.

## Scripts

- `npm run dev` — dev server
- `npm run embed` — precompute `lib/library-embeddings.json` from `lib/library.ts`
- `npm run eval` — run the labeled eval set (`lib/eval-set.ts`) through the real
  pipeline and write `lib/eval-results.json` (powers `/evals`). In-scope cases
  are graded by an independent judge model (faithfulness, actionability, voice,
  safety); out-of-scope and adversarial / red-team cases must be declined. Makes
  real model calls; costs cents.
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` / `npm run start` — production build and serve

## Editing the library

The corpus lives in `lib/library.ts`. Add or change items, then re-run
`npm run embed` to regenerate the vectors. Keep it to roughly 15 to 25 items so
retrieval stays fast and cheap.

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- `@anthropic-ai/sdk` — Claude (`claude-opus-4-7`), adaptive thinking, effort,
  prompt caching, structured output via tool use
- `@xenova/transformers` — local embeddings (all-MiniLM-L6-v2), no second key
- Fonts: Bricolage Grotesque (display + wordmark), Public Sans (body/UI), Space
  Mono (the dark run sheet only). Design language: bright color blocks (mint
  green, yellow, coral) on a clean warm base, big rounded white cards, a green
  dot mark, with load-in + scroll-reveal motion (framer-motion).

## Production handoff notes

- **Embeddings.** Local embeddings keep the prototype to a single key and run
  great in dev. For a serverless deploy, swap `lib/embeddings.ts` for a hosted
  embedding API (Voyage AI is Anthropic's recommended pairing) so cold starts
  do not pay the model-load cost. The retrieval interface stays identical.
- **Library as a service.** The corpus is seeded in code. Production would back
  it with a content store the Talent team can author into, plus a real vector
  index.
- **Behavior evidence.** The "did it land?" signal is stored in the browser for
  the demo. Production would persist it as L3 evidence against the person and
  the resource, feeding reporting back to the Talent team.

## Scope

No auth, no write-back to any LMS or HRIS, no content-authoring UI, no
cross-session memory. One follow-up loop is in scope. All data is fictional.
