# Setup

From an empty (or existing) repository to a running, agent-maintained wiki.

## 1. Drop in the templates

Copy this blueprint's [`templates/`](./templates/) into the **root of your repo**,
merging with what's there:

- `wiki/` — the whole wiki folder (schema, pages, `raw/`, requirements).
- `.vscode/mcp.json` — registers the MCP server (merge into an existing file if you
  already have one — add the `llm-wiki-kit` entry under `servers`).
- `.github/agents/wiki-maintainer.agent.md` — the VS Code custom agent.
- `AGENTS.md` — the root agent guide (merge a pointer into an existing one).

> Empty-dir markers: the `raw/`, `wiki/wiki/concepts/`, and
> `wiki/wiki/components/` folders ship with a `.gitkeep`. Delete each once you add
> real content there.

## 2. Create the Python environment and install the tool

llm-wiki-kit needs **Python 3.10+**. `.vscode/mcp.json` expects a `.venv/` at the
repo root.

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1          # Windows PowerShell
#   source .venv/bin/activate       # macOS / Linux
pip install -r wiki/requirements.txt
```

> **Non-Windows:** edit `.vscode/mcp.json` and change the `command` from
> `${workspaceFolder}/.venv/Scripts/llm-wiki-kit.exe` to
> `${workspaceFolder}/.venv/bin/llm-wiki-kit`.
>
> **Ingesting PDFs/URLs/YouTube?** Install an extra instead — see the commented
> options in `wiki/requirements.txt`.

## 3. Personalize the schema

Open [`wiki/WIKI.md`](./templates/wiki/WIKI.md) and replace the bracketed
placeholders — `[this project]` and the example file/symbol names — with your own.
This file is the config that shapes how the agent maintains everything, so it's
worth a careful read.

## 4. Start the MCP server

In VS Code, open `.vscode/mcp.json` and click **Start** on the `llm-wiki-kit`
server (or run **“MCP: List Servers” → llm-wiki-kit → Start** from the Command
Palette).

In an **Agent-mode** chat, open the tools picker and confirm you can see
`wiki_search`, `wiki_read_page`, `wiki_write_page`, `wiki_ingest`, `wiki_lint`,
`wiki_status`, `wiki_log`, `wiki_graph`.

## 5. Seed the first pages

Ask your agent (or select the **Wiki Maintainer** agent):

> "Read `wiki/WIKI.md`. Then explore the repo and write the architecture hub as
> `concepts/architecture-overview.md` — synthesize how the major pieces fit
> together, cite concrete file paths, cross-link related pages, update `index.md`,
> and append a `wiki_log` entry. Finish with `wiki_lint` and `wiki_graph`."

Repeat per subsystem. Good early pages: an **architecture overview**, the main
**data/control flow**, the **build/CI** path, and one `components/` page per major
module.

## 6. Commit

The wiki is plain markdown — commit it with your code. The generated
`.llm-wiki-kit.db` and `wiki-graph.html` are already gitignored.

```bash
git add wiki .vscode/mcp.json .github/agents AGENTS.md
git commit -m "docs: add agent-maintained llm-wiki"
```

When you're ready to keep it healthy over time, see
[`DEPLOYMENT.md`](./DEPLOYMENT.md).

## Troubleshooting

**No `wiki_*` tools in the picker** — the server didn't start. Check
`.vscode/mcp.json` points at an existing executable (`.venv/Scripts/llm-wiki-kit.exe`
on Windows, `.venv/bin/llm-wiki-kit` elsewhere) and that `pip install` succeeded.

**`UnicodeDecodeError` / crash on non-ASCII** — `PYTHONUTF8=1` isn't set. It's in
`mcp.json` already; set it too for any manual CLI call
(`$env:PYTHONUTF8 = "1"`).

**Search misses a page you wrote by hand** — pages written directly to disk aren't
in the FTS index until re-synced. Re-run the index/graph command in
[`wiki/README.md`](./templates/wiki/README.md#without-vs-code--mcp), or write pages
via `wiki_write_page`.
