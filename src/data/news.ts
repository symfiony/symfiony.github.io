import { l, type Text } from '../i18n/lang';
import { sourceIndex } from './sources';
import autoNews from './auto/news.json';
import autoVideos from './auto/videos.json';
// Kabar pilihan yang ditulis sendiri. `date` adalah tanggal terbit sumber. kind: official = pengumuman JKT48, media = pemberitaan pihak ketiga
export interface News { date: string; title: Text; text: Text; kind: 'official' | 'media'; src: string }
export const news: News[] = [
  { date: '2026-12-21', title: l('Fiony memerankan Anzu di serial Love Live! versi JKT48', 'Fiony plays Anzu in JKT48’s Love Live! series', 'JKT48版「ラブライブ！」ドラマでフィオニーがアンズ役に'), text: l('JKT48 mengumumkan 10 pemeran “Love Live! School Idol Musical JKT48 Ver.” Serialnya dijadwalkan tayang awal 2027 di YouTube JKT48 dan direncanakan berlanjut ke panggung teater.', 'JKT48 announced the 10 cast members of “Love Live! School Idol Musical JKT48 Ver.” The series is due on JKT48’s YouTube channel in early 2027, with a theater show planned afterwards.', 'JKT48が「Love Live! School Idol Musical JKT48 Ver.」のキャスト10人を発表。2027年初めにJKT48のYouTubeで公開され、その後は劇場での上演も計画されています。'), kind: 'official', src: 'jkt48-musical' },
  { date: '2026-12-21', title: l('Fiony, Marsha, dan Christy jadi kapten tim', 'Fiony, Marsha, and Christy named team captains', 'フィオニー、Marsha、Christyが各チームのキャプテンに'), text: l('Kapten untuk Team Love, Team Dream, dan Team Passion diumumkan di konser ulang tahun ke-15 JKT48 pada 19 Desember.', 'The captains of Team Love, Team Dream, and Team Passion were announced at JKT48’s 15th anniversary concert on 19 December.', '12月19日のJKT48 15周年コンサートで、Team Love、Team Dream、Team Passionのキャプテンが発表されました。'), kind: 'media', src: 'jawapos-kapten' },
  { date: '2026-12-20', title: l('Lagu baru untuk Team Love', 'A new song for Team Love', 'Team Loveに新曲'), text: l('“Bahkan di Sini pun Ada Malaikat” diperkenalkan di konser yang sama. Versi aslinya berasal dari pertunjukan NMB48 Team N.', '“Bahkan di Sini pun Ada Malaikat” was introduced at the same concert. The original comes from an NMB48 Team N stage.', '同じコンサートで「Bahkan di Sini pun Ada Malaikat」が初披露されました。原曲はNMB48 チームNの公演曲です。'), kind: 'media', src: 'rri-konser' },
  { date: '2026-10-26', title: l('Tiga anggota baru Team Love mulai 1 Januari 2027', 'Three new Team Love members from 1 January 2027', '2027年1月1日からTeam Loveに新メンバー3人'), text: l('Virgi, Maira, dan Ekin dari generasi 13 akan dipromosikan menjadi member inti dan bergabung dengan tim Fiony.', 'Virgi, Maira, and Ekin from the 13th generation will be promoted to core members and join Fiony’s team.', '13期生のVirgi、Maira、Ekinが正規メンバーに昇格し、フィオニーのチームに加わります。'), kind: 'media', src: 'idn-gen13' },
  { date: '2026-10-24', title: l('MV “Ayo Senyumlah” dirilis', '“Ayo Senyumlah” music video released', '「Ayo Senyumlah」のMVが公開'), text: l('Single ke-28 JKT48 menampilkan seluruh member inti, termasuk Fiony.', 'JKT48’s 28th single features all core members, including Fiony.', 'JKT48の28thシングルには、フィオニーを含む正規メンバー全員が参加しています。'), kind: 'official', src: 'yt-senyum' },
];

// Kabar otomatis dari src/data/auto (diisi oleh `npm run update`) digabung dengan kabar pilihan di atas.
// Kalau alamat sumbernya sama, versi yang ditulis sendiri yang dipakai.
export interface FeedItem { date: string; title: Text; text: Text; kind: 'official' | 'media'; url: string; publisher: Text; auto: boolean }
const MAX_FEED = 7;
const curated: FeedItem[] = news.map((n) => { const s = sourceIndex.get(n.src)!; return { date: n.date, title: n.title, text: n.text, kind: n.kind, url: s.url, publisher: s.publisher, auto: false }; });
const announcement = l('Pengumuman resmi JKT48 yang menyebut Fiony atau Team Love.', 'An official JKT48 announcement mentioning Fiony or Team Love (in Indonesian).', 'フィオニーまたはTeam Loveに関するJKT48の公式発表です（インドネシア語）。');
const video = l('Video baru di kanal YouTube JKT48 yang menyebut Fiony atau Team Love.', 'A new video on JKT48’s YouTube channel mentioning Fiony or Team Love.', 'JKT48のYouTubeチャンネルに公開された、フィオニーまたはTeam Loveに関する動画です。');
const automatic: FeedItem[] = [
  ...autoNews.fiony.map((n) => ({ date: n.date, title: n.title, text: announcement, kind: 'official' as const, url: n.url, publisher: 'JKT48', auto: true })),
  ...autoVideos.fiony.map((v) => ({ date: v.date, title: v.title, text: video, kind: 'official' as const, url: v.url, publisher: l('JKT48 di YouTube', 'JKT48 on YouTube', 'JKT48（YouTube）'), auto: true })),
].filter((x) => !curated.some((c) => c.url === x.url));
export const feed = [...curated, ...automatic].sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX_FEED);
export const others = autoNews.others.filter((x) => !feed.some((f) => f.url === x.url));
export const feedChecked = autoNews.checked < autoVideos.checked ? autoNews.checked : autoVideos.checked;
