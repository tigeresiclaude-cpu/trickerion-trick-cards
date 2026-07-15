# Filter icons

These WebP icons are **cropped straight from the real Trickerion trick-card art**
(`card-originals/*.png`) by `scripts/crop-icons.mjs` — the actual in-game
component tokens, category medallions, level stars, and the Trickerion-Shard gem.

Regenerate them with:

```bash
npm run crop:icons
```

Each icon is cropped from a card where the target token appears as a single
(un-stacked) instance, then resized to 160×160 WebP (~4 KB each — they all load
on first paint, so they're kept tiny). To adjust a crop, edit the `CROPS`
coordinate map in `scripts/crop-icons.mjs` and re-run.

The filter buttons load `/icons/<slug>.webp` and fall back to a short text label
if a file is missing. Slugs:

- **Categories:** `cat-mechanical`, `cat-optical`, `cat-spiritual`, `cat-escape`
- **Levels:** `level-1`, `level-16`, `level-36`
- **Components:** `comp-wood/metal/glass/fabric/rope/petroleum/saw/animal/padlock/mirror/disguise/cog`
- **Yield:** `yield-shards`
