# Trickerion Trick cards list

A fast, browsable database of the 32 Trickerion trick cards, built with
React 19 + Vite + Tailwind 4. Filter by category, level, component, and whether
a trick yields Trickerion Shards.

## Develop

```bash
npm install
npm run dev
```

## Card images

The card art lives in `card-originals/` as full-size PNGs (~570 MB, git-ignored).
`public/cards/` holds small optimized **WebP** (~2 MB total) that actually ship.
Regenerate them whenever the originals change:

```bash
npm run optimize:images   # PNG -> WebP, ~600px wide, ~99% smaller
```

This step is essential: the raw PNGs are ~12 MB each, and serving them would blow
the Firebase free-tier transfer cap in a single page view.

## Filter icons

Filter buttons load icons from `public/icons/<slug>.svg` and fall back to a text
label until the file exists. See [`public/icons/README.md`](public/icons/README.md)
for the exact filenames.

## Deploy to Firebase Hosting (free / Spark plan)

The optimized build fits comfortably in the free tier (10 GB storage,
360 MB/day transfer).

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com)
   (the free **Spark** plan is fine).
2. Install the CLI and log in:
   ```bash
   npm install -g firebase-tools
   firebase login
   ```
3. Put your real project id in [`.firebaserc`](.firebaserc) (replace
   `YOUR_FIREBASE_PROJECT_ID`), or run `firebase use --add`.
4. Build and deploy:
   ```bash
   npm run deploy       # runs `npm run build` then `firebase deploy --only hosting`
   ```

`firebase.json` sets a SPA rewrite (all routes → `index.html`) and a 1-year
immutable cache on hashed assets, card images, and icons, so repeat visits cost
almost no transfer.

## Data accuracy

`reqComponents` and `yieldsShards` in [`src/data/trickCards.js`](src/data/trickCards.js)
are **best-effort guesses** based on the real game, not verified against the
official cards — review and correct them as needed.
