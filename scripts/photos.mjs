// Menyiapkan foto galeri sebelum build. Semua foto berasal dari public/img di proyek ini, tidak ada yang diunduh.
// Tiap foto dibuatkan versi WebP dari 480 px sampai ukuran aslinya (maksimal 1440 px) supaya halaman ringan.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const DIR = 'public/img/';
const src = readFileSync('src/data/gallery.ts', 'utf8');
const files = [...src.matchAll(/file: '([^']+)'/g)].map((m) => m[1]);
const missing = files.filter((f) => !existsSync(DIR + f));
if (missing.length) {
  console.error(`Foto belum ada di ${DIR}: ${missing.join(', ')}`);
  process.exit(1);
}
const manifest = {};
mkdirSync(DIR + 'w', { recursive: true });
for (const f of files) {
  const base = f.replace(/\.\w+$/, '');
  const { width } = await sharp(DIR + f).metadata();
  const sizes = [...new Set([480, 960, 1440].filter((w) => w < width).concat(Math.min(width, 1440)))];
  for (const w of sizes) await sharp(DIR + f).resize(w).webp({ quality: 82 }).toFile(`${DIR}w/${base}-${w}.webp`);
  manifest[f] = sizes;
}
writeFileSync('src/data/photo-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`foto siap: ${files.length}/${files.length}`);
