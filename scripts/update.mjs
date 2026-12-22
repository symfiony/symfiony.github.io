// Memperbarui src/data/auto dari sumber resmi: jadwal teater dan berita (jkt48.com), serta feed video YouTube JKT48.
// Dijalankan otomatis oleh .github/workflows/deploy.yml, atau manual dengan `npm run update`.
// Kalau satu sumber gagal atau bentuk datanya berubah, data lama sumber itu dipertahankan.
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';

const JKT48 = process.env.SYMFIONY_JKT48 || 'https://jkt48.com';
const YOUTUBE = process.env.SYMFIONY_YOUTUBE || 'https://www.youtube.com';
const DIR = process.env.SYMFIONY_AUTO_DIR || 'src/data/auto/';
const PAUSE = Number(process.env.SYMFIONY_PAUSE ?? 1000); // jeda antar permintaan
const NOW = process.env.SYMFIONY_NOW ? new Date(process.env.SYMFIONY_NOW) : new Date();
const CHANNEL = 'UCaIbbu5Xg3DpHsn_3Zw2m9w'; // kanal YouTube resmi JKT48
const MAX_SHOWS = 6;
const MAX_OTHERS = 4;
const MAX_KEPT = 30;
// Pengumuman penjualan dan teknis tidak ditampilkan di daftar umum, kecuali menyebut Fiony
const SKIP = /photobook|video call|2-?shot|merchandise|peraturan|chekicha|penjualan|timetable/i;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const wib = (d) => new Date(+new Date(d) + 7 * 36e5).toISOString().slice(0, 10);
const today = wib(NOW);
const must = (ok, msg) => { if (!ok) throw new Error(msg); };
const isDay = (d) => /^\d{4}-\d\d-\d\d$/.test(d) && !Number.isNaN(+new Date(d));
const clean = (s) => String(s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const load = (f) => JSON.parse(readFileSync(DIR + f, 'utf8'));

async function get(url) {
  for (let i = 1; ; i++) {
    let r;
    try {
      r = await fetch(url, { headers: { 'User-Agent': 'SymfionyUpdater/1.0 (+https://symfiony.vanevaan.my.id)' }, signal: AbortSignal.timeout(20000) });
    } catch (e) {
      if (i === 4) throw new Error(`tidak bisa dihubungi (${e.cause?.code || e.name})`);
    }
    if (r?.ok) { const t = await r.text(); await wait(PAUSE); return t; }
    // 4xx berarti ditolak: jangan dicoba lagi. 5xx biasanya sementara.
    if (r && r.status < 500) throw new Error(`HTTP ${r.status}`);
    if (r && i === 4) throw new Error(`HTTP ${r.status}`);
    await wait(PAUSE * 2 * i);
  }
}
const api = async (path) => {
  let j;
  const t = await get(`${JKT48}/api/v1/${path}`);
  try { j = JSON.parse(t); } catch { throw new Error('jawaban bukan JSON'); }
  must(j && j.status === true && j.data, 'bentuk data berubah');
  return j.data;
};

async function updateSchedule(old) {
  const [y, m] = today.split('-').map(Number);
  const rows = [];
  for (const [yy, mm] of [[y, m], m === 12 ? [y + 1, 1] : [y, m + 1]]) {
    const d = await api(`schedules?lang=id&month=${mm}&year=${yy}`);
    must(Array.isArray(d), 'daftar jadwal bukan array');
    rows.push(...d);
  }
  must(rows.length === 0 || rows.some((x) => 'type' in x && 'date' in x && 'title' in x), 'kolom jadwal berubah');
  const shows = rows
    .filter((x) => x.type === 'SHOW' && x.status !== false && isDay(x.date) && x.date >= today && x.title && /^[\w-]+$/.test(x.link || ''))
    .sort((a, b) => (a.date + a.start_time).localeCompare(b.date + b.start_time))
    .slice(0, MAX_SHOWS);
  const out = [];
  for (const x of shows) {
    // fiony: true / false menurut lineup resmi, null kalau lineup belum ada atau tidak bisa dibaca
    let fiony = null;
    try {
      const d = await api(`schedules/${x.link}?lang=id`);
      if (Array.isArray(d.jkt48_member) && d.jkt48_member.length) fiony = d.jkt48_member.some((p) => /^fiony/i.test(p.name || ''));
    } catch (e) {
      fiony = old.shows.find((o) => o.link === x.link)?.fiony ?? null;
      console.warn(`lineup ${x.link}: ${e.message}`);
    }
    out.push({ link: x.link, date: x.date, time: /^\d\d:\d\d/.test(x.start_time || '') ? x.start_time.slice(0, 5) : null, title: clean(x.title), team: /^[A-Z0-9]+$/.test(x.jkt48_member_type || '') ? x.jkt48_member_type : null, fiony });
  }
  return { checked: today, shows: out };
}

async function updateNews(old) {
  const rows = await api('news?lang=id&page=1&limit=20');
  must(Array.isArray(rows) && rows.length && rows.every((x) => Number.isInteger(x.news_id) && x.title && x.link && x.valid_date_from), 'kolom berita berubah');
  const ok = rows.filter((x) => x.is_published !== false && /^[\w-]+$/.test(x.link) && !Number.isNaN(+new Date(x.valid_date_from)) && wib(x.valid_date_from) <= today);
  const item = (x) => ({ id: x.news_id, date: wib(x.valid_date_from), title: clean(x.title), url: `https://jkt48.com/news/${x.link}` });
  const fiony = [];
  let last = old.lastId;
  for (const x of ok.filter((n) => n.news_id > old.lastId).sort((a, b) => a.news_id - b.news_id)) {
    const d = await api(`news/${x.link}?lang=id`);
    must(typeof d.result?.content_body === 'string', 'isi berita berubah');
    if (/fiony/i.test(x.title + d.result.content_body) || /team love/i.test(x.title)) fiony.push(item(x));
    last = x.news_id;
  }
  const kept = [...fiony, ...old.fiony].filter((x, i, a) => a.findIndex((o) => o.url === x.url) === i).sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX_KEPT);
  const others = ok.map(item).filter((x) => !SKIP.test(x.title) && !kept.some((k) => k.url === x.url)).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, MAX_OTHERS);
  return { checked: today, lastId: last, fiony: kept, others };
}

async function updateVideos(old) {
  const xml = await get(`${YOUTUBE}/feeds/videos.xml?channel_id=${CHANNEL}`);
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((x) => x[1]);
  must(entries.length, 'feed YouTube kosong');
  const pick = (x, t) => decode((x.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)) || [])[1] || '');
  const found = entries
    .map((x) => ({ id: pick(x, 'yt:videoId'), date: pick(x, 'published'), title: clean(pick(x, 'title')), about: pick(x, 'media:description') }))
    .filter((v) => /^[\w-]{11}$/.test(v.id) && v.title && !Number.isNaN(+new Date(v.date)) && (/fiony/i.test(v.title + v.about) || /team love/i.test(v.title)))
    .map((v) => ({ id: v.id, date: wib(v.date), title: v.title, url: `https://www.youtube.com/watch?v=${v.id}` }));
  return { checked: today, fiony: [...found, ...old.fiony].filter((x, i, a) => a.findIndex((o) => o.id === x.id) === i).sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX_KEPT) };
}

const jobs = [['Jadwal teater', 'schedule.json', updateSchedule], ['Berita JKT48', 'news.json', updateNews], ['Video YouTube', 'videos.json', updateVideos]];
const report = [];
let changed = false;
let failed = 0;
for (const [name, file, run] of jobs) {
  const old = load(file);
  try {
    const next = await run(old);
    const same = JSON.stringify(next) === JSON.stringify(old);
    if (!same) { writeFileSync(DIR + file, JSON.stringify(next, null, 2) + '\n'); changed = true; }
    report.push(`- ${name}: ${same ? 'tidak ada perubahan' : 'diperbarui'}`);
  } catch (e) {
    failed++;
    report.push(`- ${name}: GAGAL, ${e.message}. Data lama (${old.checked}) tetap dipakai.`);
  }
}
console.log(report.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Pembaruan data\n${report.join('\n')}\n`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\nfailed=${failed}\n`);
