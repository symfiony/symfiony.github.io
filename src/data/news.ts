import { l, type Text } from '../i18n/lang';
import { sourceIndex } from './sources';
// Kabar pilihan yang ditulis sendiri. `date` adalah tanggal terbit sumber. kind: official = pengumuman JKT48, media = pemberitaan pihak ketiga
export interface News { date: string; title: Text; text: Text; kind: 'official' | 'media'; src: string }
export const news: News[] = [
  { date: '2026-12-21', title: l('Fiony memerankan Anzu di serial Love Live! versi JKT48', 'Fiony plays Anzu in JKT48’s Love Live! series', 'JKT48版「ラブライブ！」ドラマでフィオニーがアンズ役に'), text: l('JKT48 mengumumkan 10 pemeran “Love Live! School Idol Musical JKT48 Ver.” Serialnya dijadwalkan tayang awal 2027 di YouTube JKT48 dan direncanakan berlanjut ke panggung teater.', 'JKT48 announced the 10 cast members of “Love Live! School Idol Musical JKT48 Ver.” The series is due on JKT48’s YouTube channel in early 2027, with a theater show planned afterwards.', 'JKT48が「Love Live! School Idol Musical JKT48 Ver.」のキャスト10人を発表。2027年初めにJKT48のYouTubeで公開され、その後は劇場での上演も計画されています。'), kind: 'official', src: 'jkt48-musical' },
  { date: '2026-12-21', title: l('Fiony, Marsha, dan Christy jadi kapten tim', 'Fiony, Marsha, and Christy named team captains', 'フィオニー、Marsha、Christyが各チームのキャプテンに'), text: l('Kapten untuk Team Love, Team Dream, dan Team Passion diumumkan di konser ulang tahun ke-15 JKT48 pada 19 Desember.', 'The captains of Team Love, Team Dream, and Team Passion were announced at JKT48’s 15th anniversary concert on 19 December.', '12月19日のJKT48 15周年コンサートで、Team Love、Team Dream、Team Passionのキャプテンが発表されました。'), kind: 'media', src: 'jawapos-kapten' },
  { date: '2026-12-20', title: l('Lagu baru untuk Team Love', 'A new song for Team Love', 'Team Loveに新曲'), text: l('“Bahkan di Sini pun Ada Malaikat” diperkenalkan di konser yang sama. Versi aslinya berasal dari pertunjukan NMB48 Team N.', '“Bahkan di Sini pun Ada Malaikat” was introduced at the same concert. The original comes from an NMB48 Team N stage.', '同じコンサートで「Bahkan di Sini pun Ada Malaikat」が初披露されました。原曲はNMB48 チームNの公演曲です。'), kind: 'media', src: 'rri-konser' },
  { date: '2026-10-26', title: l('Tiga anggota baru Team Love mulai 1 Januari 2027', 'Three new Team Love members from 1 January 2027', '2027年1月1日からTeam Loveに新メンバー3人'), text: l('Virgi, Maira, dan Ekin dari generasi 13 akan dipromosikan menjadi member inti dan bergabung dengan tim Fiony.', 'Virgi, Maira, and Ekin from the 13th generation will be promoted to core members and join Fiony’s team.', '13期生のVirgi、Maira、Ekinが正規メンバーに昇格し、フィオニーのチームに加わります。'), kind: 'media', src: 'idn-gen13' },
  { date: '2026-10-24', title: l('MV “Ayo Senyumlah” dirilis', '“Ayo Senyumlah” music video released', '「Ayo Senyumlah」のMVが公開'), text: l('Single ke-28 JKT48 menampilkan seluruh member inti, termasuk Fiony.', 'JKT48’s 28th single features all core members, including Fiony.', 'JKT48の28thシングルには、フィオニーを含む正規メンバー全員が参加しています。'), kind: 'official', src: 'yt-senyum' },
];

export interface FeedItem extends Omit<News, 'src'> { url: string; publisher: Text }
export const feed: FeedItem[] = news
  .map(({ src, ...n }) => { const s = sourceIndex.get(src); if (!s) throw new Error(`news.ts: sumber "${src}" tidak ada di sources.ts`); return { ...n, url: s.url, publisher: s.publisher }; })
  .sort((a, b) => b.date.localeCompare(a.date));

// Pengumuman umum JKT48. Judulnya dibiarkan dalam bahasa aslinya.
export const others: { date: string; title: string; url: string }[] = [
  { date: '2026-12-08', title: 'Pengumuman Mengenai Live Streaming AYO SENYUMLAH | JKT48 15th Anniversary Concert', url: 'https://jkt48.com/news/pengumuman-mengenai-live-streaming-ayo-senyumlah-jkt48-15th-anniversary-concert' },
  { date: '2026-11-21', title: 'Pengumuman Mengenai JKT48 2nd Generation Special Stage “HOMECOMING: Then, Now, Always.”', url: 'https://jkt48.com/news/pengumuman-mengenai-jkt48-2nd-generation-special-stage-homecoming-then-now-always' },
  { date: '2026-11-21', title: 'Pengumuman Mengenai Gerakan “Tularkan Senyum Bersama JKT48”', url: 'https://jkt48.com/news/pengumuman-mengenai-gerakan-tularkan-senyum-bersama-jkt48' },
  { date: '2026-11-13', title: 'Pengumuman Mengenai Audisi JKT48 Generasi Ke-15', url: 'https://jkt48.com/news/pengumuman-mengenai-audisi-jkt48-generasi-ke-15' },
];
