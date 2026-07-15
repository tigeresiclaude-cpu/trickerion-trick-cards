// Converts the full-size card PNGs in card-originals/ into small, web-friendly
// WebP files in public/cards/. The originals are ~12 MB each (2230x3439); the
// cards only ever render as tiny grid tiles, so 600px-wide WebP is plenty and
// cuts the deployed payload ~99% — essential for the Firebase free tier's
// 360 MB/day transfer cap.
//
// Run with: npm run optimize:images

import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const SRC_DIR = path.join(root, 'card-originals');
const OUT_DIR = path.join(root, 'public', 'cards');

const MAX_WIDTH = 900;
const QUALITY = 72;

const fmt = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  let files;
  try {
    files = (await readdir(SRC_DIR)).filter((f) => /\.png$/i.test(f));
  } catch {
    console.error(`No source folder found at ${SRC_DIR}`);
    console.error('Place the original card PNGs there and re-run.');
    process.exit(1);
  }

  if (files.length === 0) {
    console.error(`No .png files in ${SRC_DIR}`);
    process.exit(1);
  }

  let totalIn = 0;
  let totalOut = 0;

  for (const file of files.sort()) {
    const id = path.basename(file, path.extname(file));
    const srcPath = path.join(SRC_DIR, file);
    const outPath = path.join(OUT_DIR, `${id}.webp`);

    const { size: inSize } = await stat(srcPath);
    await sharp(srcPath)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(outPath);
    const { size: outSize } = await stat(outPath);

    totalIn += inSize;
    totalOut += outSize;
    const pct = ((1 - outSize / inSize) * 100).toFixed(1);
    console.log(`  ${id.padEnd(22)} ${fmt(inSize).padStart(10)} -> ${fmt(outSize).padStart(9)}  (-${pct}%)`);
  }

  console.log('\n' + '-'.repeat(60));
  console.log(`  ${files.length} images`);
  console.log(`  total: ${(totalIn / 1024 / 1024).toFixed(1)} MB -> ${(totalOut / 1024 / 1024).toFixed(2)} MB`);
  console.log(`  saved: ${((1 - totalOut / totalIn) * 100).toFixed(1)}%`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
