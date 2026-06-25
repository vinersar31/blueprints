# Deployment — GitHub Pages

The included workflow ([`templates/.github/workflows/deploy.yml`](./templates/.github/workflows/deploy.yml))
builds a static export and publishes it on every push to `main`.

## 1. Enable Pages

Repo → **Settings → Pages → Source: GitHub Actions**.

## 2. Add the Firebase config as repository secrets

Repo → **Settings → Secrets and variables → Actions → New repository secret**.
Add all six (the same values as your `.env.local`):

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

> Use **repository** secrets, not **environment** secrets — the build job has no
> `environment:`, so it cannot read environment-scoped secrets. The values are
> read at **build time** and baked into the static JS, so you must **re-run the
> workflow** after changing them.

## 3. Authorize the Pages domain in Firebase

Firebase Console → **Authentication → Settings → Authorized domains** → add
`<user>.github.io`. Without this, Google sign-in fails on the live site.

## 4. Push

```bash
git push origin main
```

The Pages `base_path` is supplied automatically by `actions/configure-pages` and
passed to the build as `NEXT_PUBLIC_BASE_PATH`, so assets resolve under
`/<repo>/`. Watch the run under the repo's **Actions** tab.

## Troubleshooting

**`auth/api-key-not-valid`** — A secret value is wrong or still a placeholder.
Re-copy the real values, then re-run the workflow (secrets are read at build
time, not deploy time). Also check the API key isn't restricted in the Google
Cloud Console in a way that blocks your domain.

**Blank page / 404 on `_next` assets** — A `basePath` mismatch. A project site
must be served from `/<repo>/`; the workflow sets this for you. Locally, keep
`NEXT_PUBLIC_BASE_PATH` empty so the app serves at `/`.

**Sign-in popup opens then closes with no result** — The Pages domain isn't in
Firebase's Authorized domains (step 3).

**Storage operations fail** — Firebase Storage requires the **Blaze** plan.
Either upgrade, or remove the Storage usage and `storage.rules`.

**`next export` / output errors** — Make sure `output: "export"` is set and you're
not using server-only features (API routes, server actions, dynamic server
functions). This blueprint stays fully client-side on purpose.
