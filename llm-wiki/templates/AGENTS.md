# Agent Guide

This repository keeps an **agent-maintained knowledge wiki** under `wiki/`, built
with [llm-wiki-kit](https://github.com/iamsashank09/llm-wiki-kit). Use it as your
first source of architectural context.

## Using the wiki

- **Start at** [`wiki/wiki/index.md`](wiki/wiki/index.md) — the table of contents
  linking every concept and component page.
- Pages are cross-linked with `[[wiki links]]`. The schema and conventions live in
  [`wiki/WIKI.md`](wiki/WIKI.md).

## MCP tools

The wiki is exposed as an MCP server (config in `.vscode/mcp.json`). When the
`llm-wiki-kit` server is running, prefer its tools:

- `wiki_search` — full-text search **before** answering codebase questions.
- `wiki_read_page` — read a specific page.
- `wiki_write_page` / `wiki_log` — create/update pages and record what you did.
- `wiki_lint` / `wiki_graph` — health-check links and visualize the knowledge graph.

When you learn something new about the codebase, add or update a wiki page and
cross-reference it (`[[page-name]]`) so the knowledge compounds over time.
