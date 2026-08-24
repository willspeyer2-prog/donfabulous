# DonFabulous Homes & Investment — Vite + React

A proper build setup for the DonFabulous site (converted from the single-file CDN/Babel prototype).

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Output goes to `dist/`.

## Deploying to Netlify

**Option A — connect a Git repo (recommended)**
1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. In Netlify: "Add new site" → "Import an existing project" → pick the repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
   (Both are already set in `netlify.toml`, so Netlify should pick them up automatically.)

**Option B — manual deploy**
1. Run `npm run build` locally.
2. Drag the resulting `dist/` folder into Netlify's manual deploy drop zone.

## Notes

- Tailwind is now compiled at build time (no more CDN `<script>` + in-browser JIT).
- React/JSX is compiled at build time via Vite (no more Babel Standalone in the browser).
- The `netlify.toml` includes an SPA redirect rule so client-side routing/refresh works correctly.
