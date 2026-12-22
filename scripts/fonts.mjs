// Memangkas font judul Jepang (Kaisei Opti) hanya untuk karakter yang dipakai di src/i18n dan src/data.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import subsetFont from 'subset-font';
const text = ['src/i18n/', 'src/data/'].flatMap((d) => readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => readFileSync(d + f, 'utf8'))).join('');
const chars = [...new Set(text)].filter((c) => c.codePointAt(0) >= 0x2e80).join('');
const font = readFileSync('node_modules/@fontsource/kaisei-opti/files/kaisei-opti-japanese-700-normal.woff2');
const out = await subsetFont(font, chars, { targetFormat: 'woff2' });
writeFileSync('src/assets/kaisei-opti-ja.woff2', out);
console.log(`font Jepang: ${[...chars].length} karakter, ${Math.round(out.length / 1024)} KB`);
