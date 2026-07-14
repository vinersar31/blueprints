# Wiki Schema — Codebase Knowledge Base

This file tells the agent how to maintain this wiki. It is the **single most
important file here**: it turns the LLM into a *disciplined codebase documentarian*
rather than a generic chatbot. Co-evolve it as you learn what works.

> First-use setup: replace the bracketed placeholders (project name, the example
> module/file/symbol names) with your own. Everything else is stack-agnostic.

## Purpose

An agent-facing, **compounding** knowledge base for **[this project]**. The goal is
**not** to mirror the code (an agent can already `grep` that) — it is to
**compress knowledge scattered across many source files** into durable,
cross-linked pages: how subsystems fit together, non-obvious invariants, data and
control flows, gotchas, and the *why* behind the code. Read once, synthesized, kept
current — not re-derived on every question.

## Three layers

- **`raw/`** — source material you drop in (specs, design docs, transcripts).
  **Immutable** — read from it, never edit it.
- **`wiki/`** — the pages you own entirely (`index.md`, `log.md`, `concepts/`,
  `components/`, …). You create, update, and cross-link these.
- **`WIKI.md`** — this schema: the conventions and workflows below.

## Page layout

- `concepts/` — cross-cutting architecture spanning many files (data flow, auth,
  request lifecycle, state management, build/CI, …). **This is where the pattern
  pays** — one page compresses facts from many sources.
- `components/` — one page per module/package/service: its responsibility, key
  interfaces/files, and boundaries.
- Add folders as they earn their keep (`decisions/` for design rationale,
  `gotchas/` for sharp edges / past incidents). Use **kebab-case** filenames.

## Core principles (codebase-tuned)

1. **Synthesize, don't mirror.** A page must be worth more than `grep`. If it
   would just restate one small, greppable file, don't create it — that's
   negative value. Merge related facts into one dense page; don't accumulate thin
   ones.
2. **Trust at query time.** Write pages as authoritative. Do **not** hedge with
   "verify against the source" — that makes readers pay twice (wiki *and* code).
   Keep pages correct via the lint loop instead.
3. **Cite the code.** Point at concrete paths and, for specific claims, symbols
   (e.g. `src/server/auth.ts`, `AuthService.login`). Claims must stay checkable
   and updatable.
4. **Track freshness.** Note the behavior/area a page reflects; when code there
   changes, re-examine the page. This is what makes trust-at-query-time safe.
5. **Cross-reference aggressively.** Use `[[links]]`; the value is in the
   connections. `index.md` is the **routing file** — read it first, then drill
   into the few relevant pages instead of scanning everything.
6. **File answers back.** When you work out a good cross-cutting answer, save it
   as a page so the exploration compounds instead of vanishing into chat.
7. **Keep it minimal.** Fewer, denser pages beat many thin ones — simplification
   is the hard part.

## MCP tools

- `wiki_search` — full-text search across all pages
- `wiki_read_page` — read a page
- `wiki_write_page` — create or update a page
- `wiki_ingest` — ingest a source (file path, URL, or YouTube link) into `raw/`
- `wiki_lint` — health-check (broken links, orphans, …)
- `wiki_status` — overview of the wiki
- `wiki_log` — append to the chronological log
- `wiki_graph` — regenerate the interactive HTML knowledge graph

## Page format

- A `# Title` heading, then `[[cross-links]]` to related pages.
- Optional YAML frontmatter to track provenance/freshness:
  ```yaml
  ---
  sources: [src/server/auth.ts, raw/some-spec.md]
  last_reviewed: 2026-01-01
  ---
  ```

## Workflows

### Answer a question
1. Read `index.md` (or `wiki_search`) to find the few relevant pages.
2. `wiki_read_page` them; answer, citing pages and code paths.
3. If the answer is a durable cross-cutting insight, file it back as a page and
   update `index.md` + cross-links.

### Document an area / ingest a source
1. Read the relevant source (and any `raw/` docs).
2. Create/update the concept/component page(s) — synthesize, cite, cross-link.
3. Update `index.md`; append a `wiki_log` entry.

### Lint — not optional (drift is the main failure mode)
Periodically `wiki_lint` and review: broken/missing `[[links]]`, orphan pages,
stale claims superseded by newer code, contradictions between pages, important
concepts lacking a page, coverage gaps. Fix cross-references; flag uncertain
changes for review. Run `wiki_graph` to spot hubs vs orphans.

## Index & log

- **`index.md`** — content catalog: every page as a link + one-line summary,
  grouped by category. Update on every change. It is the routing file.
- **`log.md`** — append-only timeline; start each entry
  `## [YYYY-MM-DD] <op> | <title>` so it stays greppable
  (`grep "^## \[" log.md | tail`).
