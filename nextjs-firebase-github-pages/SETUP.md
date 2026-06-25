# Setup

From an empty folder to running locally.

## 1. Scaffold the Next.js app

```bash
npx create-next-app@latest my-app --ts --app --eslint --no-src-dir --import-alias "@/*"
cd my-app
```

This blueprint keeps files at the repo root (no `src/`) and uses the `@/*` import
alias, matching the templates.

## 2. Install dependencies

```bash
npm install firebase lucide-react
npm install -D tailwindcss @tailwindcss/postcss
```

> Optional client-side fuzzy search (used by some of the shipped apps):
> `npm install minisearch`.

## 3. Drop in the templates

Copy everything from this blueprint's [`templates/`](./templates/) over the
generated project, overwriting where they overlap:

- Config — `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`,
  `.gitignore`, `.env.example`, `firebase.json`
- App — `app/globals.css`, `app/layout.tsx`, `app/page.tsx`
- Firebase — `lib/firebase.ts`, `lib/auth.tsx`, `components/AuthGate.tsx`
- Rules — `rules/firestore.rules`, `rules/storage.rules`
- CI — `.github/workflows/deploy.yml`

## 4. Create a Firebase project

1. Open the [Firebase console](https://console.firebase.google.com) → **Add project**.
2. **Build → Authentication → Get started** → enable the **Google** provider.
3. **Build → Firestore Database → Create database** (start in production mode).
4. *(Optional, for file uploads)* **Build → Storage → Get started** — this
   requires the **Blaze** (pay-as-you-go) plan.
5. **Project settings → General → Your apps → Web (`</>`)** → register an app and
   copy the `firebaseConfig` values.

## 5. Wire your environment

```bash
cp .env.example .env.local
```

Fill in the six `NEXT_PUBLIC_FIREBASE_*` values from the config you just copied.
Leave `NEXT_PUBLIC_BASE_PATH` **empty** for local development.

## 6. Deploy the security rules

```bash
npm install -g firebase-tools
firebase login
firebase use <your-project-id>
firebase deploy --only firestore:rules,storage
```

> `firebase.json` already points the CLI at `rules/firestore.rules` and
> `rules/storage.rules`. Drop `,storage` if you didn't enable Storage.

## 7. Run it

```bash
npm run dev
```

Open <http://localhost:3000> and sign in with Google. You should land on the
protected dashboard from `app/page.tsx`.

When you're ready to ship, continue to [`DEPLOYMENT.md`](./DEPLOYMENT.md).
