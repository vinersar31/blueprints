# Operating the wiki

A wiki isn't "deployed" like an app — it's **operated**: kept current, trusted, and
healthy so the agent can rely on it at query time. This is the equivalent of
shipping for this blueprint.

## The maintenance loop

Run this whenever you touch the code or the wiki:

1. **Answer from the wiki first.** For any architecture question, `wiki_search` /
   read `index.md` before spelunking the code. If the wiki can't answer, that's a
   coverage gap — fill it.
2. **File answers back.** When you (or the agent) work out a durable cross-cutting
   insight, save it as a page and update `index.md` + `[[cross-links]]`. This is
   what makes knowledge compound instead of evaporating into chat.
3. **Lint — not optional.** `wiki_lint` after changes and periodically: broken or
   missing `[[links]]`, orphan pages, stale claims superseded by newer code,
   contradictions between pages. Fix cross-references; flag uncertain changes.
4. **Visualize.** `wiki_graph` to spot hub pages vs orphans and see where the map
   is thin.
5. **Commit** the markdown with the code change that motivated it, so docs and code
   move together and get reviewed in the same PR.

> Delegate the loop: select the **Wiki Maintainer** agent
> (`.github/agents/wiki-maintainer.agent.md`) and ask it to "document X and update
> the index, cross-links, and log, then lint."

## Keep it trustworthy

- **Trust at query time.** Pages are authoritative — no "verify against source"
  hedging. That's only safe because the lint loop catches drift; don't skip it.
- **Synthesize, don't mirror.** Delete or merge any page that just restates one
  small, greppable file — it's negative value and a drift liability.
- **Track freshness.** Use the `sources:` / `last_reviewed:` frontmatter; when code
  under `sources` changes, re-review the page.

## Optional: CI drift-check

Add a lightweight job that fails the build on broken links so the wiki can't rot
silently. Example (GitHub Actions):

```yaml
# .github/workflows/wiki-lint.yml
name: wiki-lint
on:
  pull_request:
    paths: ["wiki/**"]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.11" }
      - run: pip install -r wiki/requirements.txt
      - name: Lint the wiki (fail on issues)
        env:
          PYTHONUTF8: "1"
        run: |
          python -c "from pathlib import Path; from llm_wiki_kit.core.wiki import Wiki; \
          r = Wiki(Path('wiki')).lint(); print(r['summary']); \
          exit(1 if r['issue_count'] else 0)"
```

## Optional: share the graph

`wiki_graph` writes an interactive `wiki-graph.html` (gitignored). To share it,
either commit it deliberately, publish it as a CI artifact, or host the whole
`wiki/` markdown folder with any static docs tool or Obsidian vault — the pages are
plain markdown.

## Troubleshooting

**MCP server won't start** — verify the `command` path in `.vscode/mcp.json` exists
for your OS (`.venv/Scripts/llm-wiki-kit.exe` on Windows, `.venv/bin/llm-wiki-kit`
otherwise) and that `pip install -r wiki/requirements.txt` completed.

**Crash on non-ASCII characters** — `PYTHONUTF8=1` is missing. It's set in
`mcp.json`; add `$env:PYTHONUTF8 = "1"` for manual CLI runs too.

**Search/graph out of date after hand-edits** — directly-written pages aren't in
the FTS index and deletions leave stale rows. Prefer `wiki_write_page`, or re-sync
with the index/graph command in
[`wiki/README.md`](./templates/wiki/README.md#without-vs-code--mcp).

**Lint reports orphans you meant to keep** — link them from `index.md` (the routing
file) or a related page; `index.md` and `log.md` are exempt.
