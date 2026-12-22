import { sources, sourceIndex } from '../src/data/sources';
import { facts, biography, profile } from '../src/data/profile';
import { milestones, movements } from '../src/data/timeline';
import { songs, stages, spotifyEmbeds } from '../src/data/songs';
import { videos } from '../src/data/videos';
import { news, others } from '../src/data/news';
import { theater } from '../src/data/events';
import { photos, posts } from '../src/data/gallery';
import * as D from '../src/i18n/ui';
import { langs } from '../src/i18n/lang';
import * as P from '../src/data/profile';
import * as E from '../src/data/events';
import * as S from '../src/data/sources';
import * as K from '../src/data/links';
import * as G from '../src/data/songs';
import { site } from '../src/data/site';

const errors: string[] = [];
const used = new Set<string>();
const name = (w: unknown) => (typeof w === 'string' ? w : (w as { id: string }).id);
const need = (w: unknown, ids: string[]) => {
  const where = name(w);
  if (!ids.length) errors.push(`${where}: tidak punya sumber`);
  for (const id of ids) sourceIndex.has(id) ? used.add(id) : errors.push(`${where}: sumber "${id}" tidak terdaftar`);
};
const day = (w: unknown, d: string) => { const where = name(w); if (!/^\d{4}-\d\d-\d\d$/.test(d) || Number.isNaN(+new Date(d))) errors.push(`${where}: tanggal "${d}" tidak valid`); };
const vid = (w: unknown, v?: string) => { const where = name(w); if (v && !/^[\w-]{11}$/.test(v)) errors.push(`${where}: ID YouTube "${v}" tidak valid`); };

if (new Set(sources.map((s) => s.id)).size !== sources.length) errors.push('sources: ada id ganda');
sources.forEach((s) => { day(s.id, s.checked); if (s.published) day(s.id, s.published); if (!s.url.startsWith('https://')) errors.push(`${s.id}: url harus https`); });
facts.forEach((f) => {
  need(f.label, f.src);
  if (f.status === 'verified' && !f.src.some((i) => sourceIndex.get(i)?.type !== 'community')) errors.push(`${name(f.label)}: "verified" tidak boleh hanya bersumber dari wiki`);
});
biography.forEach((b, i) => need(`biografi ${i + 1}`, b.src));
need('kutipan', profile.pinnedQuote.src);
milestones.forEach((m) => { need(m.title, m.src); day(m.title, m.date); vid(m.title, m.video); if (!movements.some((x) => x.id === m.movement)) errors.push(`${m.date}: gerakan tidak dikenal`); });
songs.forEach((s) => { need(s.title, s.src); day(s.title, s.date); vid(s.title, s.youtube); });
stages.forEach((s) => need(s.title, s.src));
spotifyEmbeds.forEach((s) => need(s.title, s.src));
videos.forEach((v) => { vid(v.title, v.id); day(v.title, v.date); });
news.forEach((n) => { need(n.title, [n.src]); day(n.title, n.date); });
others.forEach((o) => { day(o.title, o.date); if (!o.url.startsWith('https://')) errors.push(`${o.title}: url harus https`); });
need('teater', theater.src);
photos.forEach((p) => { if (!p.alt || !p.rights) errors.push(`${p.file}: alt dan rights wajib diisi`); });
posts.forEach((p) => day(p.label, p.date));

// Setiap teks harus terisi di ketiga bahasa
let texts = 0;
const walk = (v: unknown, where: string): void => {
  if (!v || typeof v !== 'object' || v instanceof Map) return;
  const o = v as Record<string, unknown>;
  if ('id' in o && 'en' in o && 'ja' in o) { texts++; for (const x of langs) if (typeof o[x] !== 'string' || !(o[x] as string).trim()) errors.push(`${where}: terjemahan "${x}" kosong`); return; }
  for (const k of Object.keys(o)) walk(o[k], `${where}.${k}`);
};
walk({ ui: D.ui, site, profil: P, perjalanan: milestones, gerakan: movements, lagu: G, video: videos, kabar: news, teater: E, foto: photos, postingan: posts, sumber: S.sources, perbedaan: S.conflicts, tautan: K }, 'teks');

const idle = sources.filter((s) => !used.has(s.id)).map((s) => s.id);
if (idle.length) console.warn('sumber belum dirujuk:', idle.join(', '));
if (errors.length) { console.error('Konten bermasalah:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`konten valid: ${sources.length} sumber, ${milestones.length} momen, ${songs.length} lagu, ${videos.length} video, ${texts} teks dalam ${langs.length} bahasa`);
