# LLM Wiki

> An **agent-maintained, in-repo knowledge base**: a folder of cross-linked
> markdown that your AI coding agent reads, searches, and keeps current over MCP —
> so architecture knowledge **compounds** instead of being re-derived on every
> question.

Powered by [llm-wiki-kit](https://github.com/iamsashank09/llm-wiki-kit). The wiki
tool has **no LLM or API key of its own** — it exposes tools (`wiki_search`,
`wiki_write_page`, `wiki_lint`, …) over the Model Context Protocol, and your agent
(GitHub Copilot in Agent mode, or any MCP-capable agent) supplies the intelligence.
Stack-agnostic: drop it into a TypeScript, Python, C++, Go, … repo unchanged.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Wiki engine | **llm-wiki-kit** (MCP server) | Read/search/write/lint/graph tools over a markdown folder; no LLM/key of its own |
| Intelligence | **Your coding agent** (Copilot Agent mode, …) | Provides the reasoning; the server only stores, searches, and lints |
| Transport | **Model Context Protocol** (stdio) | The standard way VS Code / agents invoke external tools |
| Storage | **Plain markdown** + `[[wiki links]]` | Portable, diff-able, reviewable in PRs, browsable in any editor / Obsidian |
| Search | **SQLite FTS5** (`.llm-wiki-kit.db`) | Fast full-text lookup, regenerated from the pages |
| Runtime | **Python 3.10+** (`.venv/`) | What the MCP server runs on |

## Architecture

```mermaid
flowchart TD
  You[You, in VS Code Agent chat] --> Agent[LLM coding agent]
  Agent <-->|MCP stdio| Server[llm-wiki-kit MCP server]
  WIKI[WIKI.md schema] -. governs .-> Agent
  Server -->|read / write / search| Pages[(wiki/ markdown pages)]
  Server -->|full-text index| DB[(.llm-wiki-kit.db)]
  Server -->|visualize| Graph[wiki-graph.html]
  Raw[raw/ source drops] -->|wiki_ingest| Server
  Pages -->|committed with the code| Repo[(your git repo)]
```

The agent never edits the wiki blindly: `WIKI.md` is the **schema/config** that
turns it into a disciplined documentarian, and the `wiki_lint` loop keeps pages
trustworthy so they can be relied on at query time.

## When to use

- Any non-trivial codebase where the same architecture questions get re-answered
  from scratch, and onboarding/context is expensive.
- You use an **MCP-capable agent** (VS Code Copilot Agent mode, etc.).
- You want durable, diff-able, human-browsable docs that live **with the code** and
  compound over time.

## When NOT to use

- Tiny or throwaway projects where `grep` and the README are enough.
- You have no MCP-capable agent and won't maintain the wiki by hand.
- You need a **hosted, styled docs site for end users** — use a docs generator for
  that (you can still publish this markdown alongside it).

## File map

```
templates/
├── AGENTS.md                               # root agent guide → points agents at the wiki
├── .vscode/
│   └── mcp.json                            # registers the llm-wiki-kit MCP server (PYTHONUTF8=1)
├── .github/
│   └── agents/
│       └── wiki-maintainer.agent.md        # custom "Wiki Maintainer" agent (VS Code)
└── wiki/
    ├── WIKI.md                             # THE schema/config — how the agent maintains the wiki
    ├── README.md                           # per-repo setup & usage for the wiki
    ├── requirements.txt                    # llm-wiki-kit dependency
    ├── .gitignore                          # ignores the generated FTS db + graph html
    ├── raw/                                # immutable source drops (ingest target)
    └── wiki/                               # the pages themselves
        ├── index.md                        # routing file — catalog of every page
        ├── log.md                          # append-only operation timeline
        ├── concepts/                       # cross-cutting architecture pages (where it pays)
        └── components/                     # one page per module/package/service
```

## Key decisions

### The wiki lives **in the repo**, under `wiki/`
It is versioned with the code, reviewed in PRs, and travels with the branch — so it
can cite exact paths/symbols and be corrected the moment code drifts.

### Schema-as-config (`WIKI.md`)
`WIKI.md` is the single most important file: it encodes the principles and
workflows that make the agent a *disciplined maintainer* rather than a generic
chatbot. Tuning this file is how you tune the whole system.

### Synthesize, don't mirror
Pages must be worth more than `grep`. A page that just restates one small,
greppable file is **negative value** (it's bigger than the source and goes stale).
The pattern pays when a page **compresses facts scattered across many files**.

### Trust at query time + the lint loop
Pages are written as authoritative — no "verify against source" hedging that makes
readers pay twice. Drift is the main failure mode, so `wiki_lint` (broken links,
orphans, stale claims) is **not optional**; it's what keeps query-time trust safe.

### Two agent artifacts, one job
`AGENTS.md` (repo root) is the cross-tool [agents.md](https://agents.md) guide that
points *any* agent at the wiki; `.github/agents/wiki-maintainer.agent.md` is a
VS Code **custom agent** you can select to drive maintenance. They're
complementary, not duplicates.

### `PYTHONUTF8=1` baked in
llm-wiki-kit reads pages without an explicit encoding; on Windows that crashes on
non-ASCII (arrows, em-dash, box-drawing). The MCP config sets `PYTHONUTF8=1` so
this never bites.

## Next steps

- [`SETUP.md`](./SETUP.md) — from an empty repo to a running wiki and your first page.
- [`DEPLOYMENT.md`](./DEPLOYMENT.md) — operating it: the maintenance loop, keeping it
  healthy, and optional CI drift-checks.
