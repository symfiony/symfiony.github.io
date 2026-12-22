import { sources, sourceIndex } from '../src/data/sources';
import { facts, biography, profile } from '../src/data/profile';
import { milestones, movements } from '../src/data/timeline';
import { songs, stages, spotifyEmbeds } from '../src/data/songs';
import { videos } from '../src/data/videos';
import { news } from '../src/data/news';
import { events, theater } from '../src/data/events';
import { photos, posts } from '../src/data/gallery';

const errors: string[] = [];
const used = new Set<string>();
const need = (where: string, ids: string[]) => {
  if (!ids.length) errors.push(`${where}: tidak punya sumber`);
  for (const id of ids) sourceIndex.has(id) ? used.add(id) : errors.push(`${where}: sumber "${id}" tidak terdaftar`);
};
const day = (where: string, d: string) => { if (!/^\d{4}-\d\d-\d\d$/.test(d) || Number.isNaN(+new Date(d))) errors.push(`${where}: tanggal "${d}" tidak valid`); };
const vid = (where: string, v?: string) => { if (v && !/^[\w-]{11}$/.test(v)) errors.push(`${where}: ID YouTube "${v}" tidak valid`); };

if (new Set(sources.map((s) => s.id)).size !== sources.length) errors.push('sources: ada id ganda');
sources.forEach((s) => { day(s.id, s.checked); if (s.published) day(s.id, s.published); if (!s.url.startsWith('https://')) errors.push(`${s.id}: url harus https`); });
facts.forEach((f) => {
  need(f.label, f.src);
  if (f.status === 'verified' && !f.src.some((i) => sourceIndex.get(i)?.type !== 'community')) errors.push(`${f.label}: "verified" tidak boleh hanya bersumber dari wiki`);
});
biography.forEach((b, i) => need(`biografi ${i + 1}`, b.src));
need('kutipan', profile.pinnedQuote.src);
milestones.forEach((m) => { need(m.title, m.src); day(m.title, m.date); vid(m.title, m.video); if (!movements.some((x) => x.id === m.movement)) errors.push(`${m.title}: gerakan tidak dikenal`); });
songs.forEach((s) => { need(s.title, s.src); day(s.title, s.date); vid(s.title, s.youtube); });
stages.forEach((s) => need(s.title, s.src));
spotifyEmbeds.forEach((s) => need(s.title, s.src));
videos.forEach((v) => { vid(v.title, v.id); day(v.title, v.date); });
news.forEach((n) => { need(n.title, [n.src]); day(n.title, n.date); });
events.forEach((e) => day(e.title, e.date));
need('teater', theater.src);
photos.forEach((p) => { if (!p.alt || !p.rights) errors.push(`${p.file}: alt dan rights wajib diisi`); });
posts.forEach((p) => day(p.label, p.date));

const idle = sources.filter((s) => !used.has(s.id)).map((s) => s.id);
if (idle.length) console.warn('sumber belum dirujuk:', idle.join(', '));
if (errors.length) { console.error('Konten bermasalah:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`konten valid: ${sources.length} sumber, ${milestones.length} momen, ${songs.length} lagu, ${videos.length} video`);
