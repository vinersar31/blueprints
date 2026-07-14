# Codebase Wiki

An **agent-maintained knowledge wiki** for this repository, powered by
[llm-wiki-kit](https://github.com/iamsashank09/llm-wiki-kit). It is an **MCP
server** that your AI agent (e.g. GitHub Copilot in VS Code) uses to read, search,
and update a folder of cross-linked markdown. The tool itself has **no LLM / API
key** — the connected agent provides the intelligence.

- Browse the wiki starting at [`wiki/index.md`](wiki/index.md).
- Page schema and conventions: [`WIKI.md`](WIKI.md).

## Layout

| Path | Purpose |
|------|---------|
| `wiki/` | The agent-maintained pages (`index.md`, `log.md`, `concepts/`, `components/`) |
| `raw/` | Drop source files here to ingest (immutable) |
| `WIKI.md` | The schema/instructions the agent follows |
| `requirements.txt` | The `llm-wiki-kit` dependency |
| `.llm-wiki-kit.db`, `wiki-graph.html` | Generated — gitignored |

## Setup

**Who installs it:** anyone who wants to use or update the wiki installs the tool
into a Python 3.10+ environment. [`.vscode/mcp.json`](../.vscode/mcp.json) expects
the executable in a `.venv/` at the repo root.

1. Create the environment and install the dependency:

   ```powershell
   python -m venv .venv
   .venv\Scripts\Activate.ps1          # Windows PowerShell
   pip install -r wiki/requirements.txt
   ```

2. Start the MCP server in VS Code: open [`.vscode/mcp.json`](../.vscode/mcp.json)
   and click **Start**, or run **“MCP: List Servers” → llm-wiki-kit → Start** from
   the Command Palette.

3. In an **Agent-mode** chat, confirm the tools are enabled (tools picker): you
   should see `wiki_search`, `wiki_read_page`, `wiki_write_page`, `wiki_ingest`,
   `wiki_lint`, `wiki_status`, `wiki_log`, `wiki_graph`.

> **Notes**
> - The server config sets `PYTHONUTF8=1` — required so the tool reads the UTF-8
>   pages correctly on Windows.
> - The `command` in `mcp.json` points at `.venv/Scripts/llm-wiki-kit.exe`
>   (Windows). On Linux/macOS use `.venv/bin/llm-wiki-kit`.

## Using it

Ask your agent (Copilot in Agent mode), for example:

- "Search the wiki for how authentication works."
- "Read `wiki/WIKI.md`, then document the build system as a new `concepts/` page
  and update the index and cross-links."
- "Ingest `raw/some-spec.pdf` and link it to the relevant concept pages."

The agent uses the MCP tools to search/read/write pages and keeps the index and
`[[cross-links]]` current, so the knowledge compounds over time.

## Without VS Code / MCP

The wiki is plain markdown — browse it in any editor or Obsidian. To rebuild the
search index or the interactive graph directly:

```powershell
$env:PYTHONUTF8 = "1"
.venv\Scripts\python.exe -c "from pathlib import Path; from llm_wiki_kit.core.wiki import Wiki; w = Wiki(Path('wiki')); [w.search_index.upsert_page(p.relative_to(w.wiki_dir).as_posix(), p.read_text(encoding='utf-8')) for p in w.wiki_dir.glob('**/*.md')]; print(w.generate_graph())"
```
