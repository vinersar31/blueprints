# Next.js + Firebase + GitHub Pages

> A **single-page, Google-authenticated, Firestore-backed web app** that builds to
> a fully static site and deploys to GitHub Pages on every push — with a polished
> dark UI out of the box.

This is the skeleton behind several shipped apps (a finance dashboard, a loan
tracker, a document vault). Same bones, different accent colour and domain.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js** (App Router, `output: "export"`) | Static export hosts anywhere; no server to run or pay for |
| Language | **TypeScript** (strict) | Safety, great DX |
| Styling | **Tailwind CSS v4** (CSS-first `@theme`) | No config file; design tokens live in `globals.css` |
| Icons | **lucide-react** | Consistent, tree-shakeable icon set |
| Fonts | **Geist** via `next/font` | Self-hosted, no layout shift |
| Auth | **Firebase Authentication** (Google) | Drop-in sign-in, no backend |
| Data | **Cloud Firestore** | Realtime, secured by per-user rules |
| Files *(optional)* | **Firebase Storage** | Per-user uploads (needs the Blaze plan) |
| Hosting | **GitHub Pages** via GitHub Actions | Free, one-push deploys |

## Architecture

```mermaid
flowchart TD
  Dev[git push to main] --> GHA[GitHub Actions]
  GHA -->|npm ci && next build| Static[Static export → out/]
  Static --> Pages[GitHub Pages CDN]

  Browser -->|loads static HTML/JS| Pages
  Browser -->|Google sign-in| Auth[Firebase Auth]
  Browser -->|read/write own data| FS[(Cloud Firestore)]
  Browser -->|upload/download| Store[(Firebase Storage)]

  Auth -. uid .-> FS
  Auth -. uid .-> Store
```

The browser talks **directly** to Firebase — there is no app server. Security is
enforced by Firebase Auth plus Firestore/Storage rules, not by hiding anything.

## When to use

- Personal dashboards and tools where each user only sees **their own** data.
- You want **zero** server cost and **zero** ops.
- You're happy shipping a SPA-style static export.

## When NOT to use

- You need server-side secrets, server rendering, or API routes (static export
  can't run them).
- You need shared, multi-user data with complex authorization.
- You need SEO-critical content that lives behind authentication.

## File map

```
templates/
├── next.config.ts            # output: "export" + basePath wiring
├── package.json              # deps: firebase, lucide-react, next, react, tailwind v4
├── postcss.config.mjs        # @tailwindcss/postcss
├── tsconfig.json             # strict, @/* path alias
├── .gitignore
├── .env.example              # the 6 Firebase keys + NEXT_PUBLIC_BASE_PATH
├── firebase.json             # points the CLI at the rules files
├── app/
│   ├── globals.css           # the dark design system (Tailwind v4 @theme)
│   ├── layout.tsx            # Geist fonts + <AuthProvider>
│   └── page.tsx              # minimal protected dashboard demo
├── lib/
│   ├── firebase.ts           # lazy, client-only Firebase getters
│   └── auth.tsx              # <AuthProvider> + useAuth()
├── components/
│   └── AuthGate.tsx          # loading / sign-in / app states
├── rules/
│   ├── firestore.rules       # owner-only access
│   └── storage.rules         # owner-only, size-capped uploads
└── .github/
    └── workflows/
        └── deploy.yml        # build static export → publish to Pages
```

## Key decisions

### Static export (`output: "export"`)
Produces a plain `out/` folder of HTML/JS/CSS — hostable on GitHub Pages with no
server. The trade-off: no SSR, API routes, or server secrets. Everything runs in
the browser against Firebase.

### Lazy, client-only Firebase getters
`lib/firebase.ts` creates the app/auth/db/storage instances inside getter
functions instead of at module load. The static build prerenders pages in Node
**without** env vars, so eager initialization would crash the build. Getters are
only ever called from client effects and event handlers.

### Client components only
To stay clear of this Next major's server-rendering edges, all interactive code
is `"use client"`. The blueprint deliberately avoids server components, server
actions, and API routes — none of which survive a static export anyway.

### Tailwind v4, CSS-first
There is **no `tailwind.config.js`**. Design tokens (`--color-ink-*`,
`--color-brand-*`, shadows, animations) are declared in `@theme { … }` inside
`app/globals.css` and become utilities automatically (`bg-ink-900`,
`shadow-glow`, `animate-fade-in-up`). Component classes (`.card`, `.btn-primary`,
`.input`, `.chip`) live in an `@layer components` block.

### `basePath` supplied by CI
A GitHub Pages **project** site is served from `/<repo>/`, a **user** site from
`/`. The deploy workflow reads the correct value from `actions/configure-pages`
and passes it as `NEXT_PUBLIC_BASE_PATH`, which `next.config.ts` turns into
`basePath`/`assetPrefix`. Locally the variable is empty, so the app serves at `/`.

## Re-skinning

Swap the `--color-brand-*` ramp in `app/globals.css`; everything else inherits.
Shipped variants:

| Variant | `--color-brand-400` |
| --- | --- |
| Sky / indigo *(default)* | `#38bdf8` |
| Emerald | `#34d399` |
| Violet | `#a78bfa` |

## Next steps

- [`SETUP.md`](./SETUP.md) — scaffold and run locally.
- [`DEPLOYMENT.md`](./DEPLOYMENT.md) — ship to GitHub Pages.
