// Crops filter icons straight from the real Trickerion card art in
// card-originals/*.png (2230x3439) into public/icons/*.webp.
//
// For each icon we pick a source card where the target token appears as a
// single (un-stacked) instance so the crop is clean. Coordinates were measured
// off the full-res cards; tweak here and re-run if a crop is off.
//
// Run with: npm run crop:icons

import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const SRC = path.join(root, 'card-originals');
const OUT = path.join(root, 'public', 'icons');
// 160px is 4x the 40px button — plenty for retina. WebP keeps these photographic
// crops tiny (they all load on first paint, unlike the lazy-loaded cards).
const OUT_SIZE = 160;

// slug -> { card, left, top, w, h }  (region in full-res 2230x3439 pixels)
const CROPS = {
  // Category medallions (top-centre, same box on every card)
  'cat-mechanical': { card: 'mech_1_linking',   left: 966, top: 145, w: 260, h: 260 },
  'cat-optical':    { card: 'opt_1_butterflies',left: 966, top: 145, w: 260, h: 260 },
  'cat-spiritual':  { card: 'spir_1_mind',      left: 966, top: 145, w: 260, h: 260 },
  'cat-escape':     { card: 'esc_1_barrels',    left: 966, top: 145, w: 260, h: 260 },

  // Component tokens (single instance on the chosen card)
  'comp-wood':      { card: 'esc_1_barrels',     left: 1797, top: 1740, w: 262, h: 262 },
  'comp-metal':     { card: 'mech_1_linking',    left: 1790, top: 1740, w: 262, h: 262 },
  'comp-glass':     { card: 'spir_1_mind',       left: 1800, top: 1740, w: 262, h: 262 },
  'comp-fabric':    { card: 'opt_1_butterflies', left: 1800, top: 1740, w: 262, h: 262 },
  'comp-rope':      { card: 'esc_1_water',        left: 941,  top: 1740, w: 262, h: 262 },
  'comp-petroleum': { card: 'mech_1_levitation',  left: 1340, top: 1740, w: 262, h: 262 },
  'comp-saw':       { card: 'opt_1_bottle',       left: 1340, top: 1726, w: 262, h: 262 },
  'comp-animal':    { card: 'mech_1_piano',       left: 941,  top: 1740, w: 262, h: 262 },
  'comp-padlock':   { card: 'esc_16_walled',      left: 942,  top: 1718, w: 262, h: 262 },
  'comp-mirror':    { card: 'spir_1_window',      left: 941,  top: 1740, w: 262, h: 262 },
  'comp-disguise':  { card: 'esc_16_prison',      left: 1350, top: 1721, w: 262, h: 262 },
  'comp-cog':       { card: 'mech_16_hornet',     left: 941,  top: 1719, w: 262, h: 262 },

  // Level stars (bottom-right, same box on every card)
  'level-1':  { card: 'esc_1_barrels',  left: 1818, top: 3046, w: 255, h: 255 },
  'level-16': { card: 'mech_16_hornet', left: 1818, top: 3046, w: 255, h: 255 },
  'level-36': { card: 'mech_36_saws',   left: 1818, top: 3046, w: 255, h: 255 },

  // Trickerion Shard reward gem (yield column)
  'yield-shards': { card: 'esc_36_maiden', left: 1105, top: 2545, w: 150, h: 150 },
};

async function main() {
  await mkdir(OUT, { recursive: true });
  for (const [slug, c] of Object.entries(CROPS)) {
    const srcPath = path.join(SRC, `${c.card}.png`);
    const outPath = path.join(OUT, `${slug}.webp`);
    await sharp(srcPath)
      .extract({ left: c.left, top: c.top, width: c.w, height: c.h })
      .resize(OUT_SIZE, OUT_SIZE, { fit: 'cover' })
      .webp({ quality: 82 })
      .toFile(outPath);
    const { size } = await stat(outPath);
    console.log(`  ${slug.padEnd(16)} <- ${c.card.padEnd(20)} ${(size / 1024).toFixed(1)} KB`);
  }
  console.log(`\n  ${Object.keys(CROPS).length} icons written to public/icons/`);
}

main().catch((err) => { console.error(err); process.exit(1); });
