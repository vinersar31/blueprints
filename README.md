# Blueprints

Reusable, battle-tested patterns for shipping apps fast. Each **blueprint** is a
self-contained folder with documentation and copy-paste-ready templates distilled
from real, shipped projects.

## Catalog

| Blueprint | Stack | What you get |
| --- | --- | --- |
| [nextjs-firebase-github-pages](./nextjs-firebase-github-pages/) | Next.js · Firebase · Tailwind v4 · GitHub Pages | A Google-authenticated, Firestore-backed static app with a dark design system and one-push CI deployment |
| [llm-wiki](./llm-wiki/) | llm-wiki-kit · MCP · Markdown · SQLite FTS | An agent-maintained, in-repo knowledge base your AI agent reads and updates over MCP, so architecture knowledge compounds instead of being re-derived |

## What is a blueprint?

A blueprint captures *how* to build a particular kind of thing — the stack, the
architecture decisions, the wiring, and the gotchas — so the next project starts
near the finish line instead of a blank folder.

Every blueprint follows the same layout:

```
<blueprint-name>/
├── README.md        # Overview, architecture, when to use, file map, key decisions
├── SETUP.md         # Step-by-step from an empty folder to running locally
├── DEPLOYMENT.md    # Shipping it: hosting, secrets, troubleshooting
└── templates/       # Copy-paste-ready source files
```

## Using a blueprint

1. Read the blueprint's `README.md` to confirm it fits your problem.
2. Follow `SETUP.md` to scaffold the project and drop in the `templates/`.
3. Follow `DEPLOYMENT.md` to ship it.

## Adding a blueprint

Copy [`_TEMPLATE/`](./_TEMPLATE/) to a new `kebab-case` folder, fill in the docs,
add your `templates/`, and link it from the catalog above.