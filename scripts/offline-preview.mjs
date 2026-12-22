// Menyalin dist ke folder pratinjau dengan alamat relatif, supaya bisa dibuka langsung dari disk tanpa server.
// Untuk situs yang tayang, pakai folder dist.
import { cpSync, rmSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
rmSync('pratinjau', { recursive: true, force: true });
cpSync('dist', 'pratinjau', { recursive: true });
for (const f of walk('pratinjau')) {
  if (!/\.(html|css)$/.test(f) || f.endsWith('404.html')) continue; // 404 dilayani dari alamat mana pun, jadi tetap absolut
  const depth = relative('pratinjau', f).split(sep).length - 1;
  const up = depth ? '../'.repeat(depth) : './';
  let t = readFileSync(f, 'utf8');
  if (f.endsWith('.css')) t = t.replace(/url\((['"]?)\/(?!\/)/g, `url($1${up}`);
  else t = t
    .replace(/(\s(?:href|src|content)=")\/(?!\/)([^"]*)"/g, (_, a, p) => {
      const [path, hash = ''] = p.split('#');
      const file = path === '' || path.endsWith('/') ? path + 'index.html' : path;
      if (hash && join('pratinjau', file) === f) return `${a}#${hash}"`;
      return `${a}${up}${file}${hash ? '#' + hash : ''}"`;
    })
    .replace(/(\ssrcset=")([^"]*)"/g, (_, a, p) => `${a}${p.replace(/(^|,\s*)\/(?!\/)/g, `$1${up}`)}"`);
  t = t.replace(/<link rel="preload"[^>]*>/g, '');
  // Skrip modul tidak jalan saat halaman dibuka langsung dari disk, jadi dipakai skrip biasa dengan defer
  if (f.endsWith('.html')) t = t.replace(/<script type="module" src=/g, '<script defer src=');
  writeFileSync(f, t);
}
console.log('pratinjau siap: buka pratinjau/index.html');
