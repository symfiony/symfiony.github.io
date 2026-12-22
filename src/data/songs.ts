import { l, type L, type Text } from '../i18n/lang';
// role: center | double-center | senbatsu (formasi utama single) | participant (lagu di luar single utama)
// Semua judul di sini adalah rilisan grup JKT48, bukan rilisan solo Fiony.
// original: judul asli Jepang, hanya ditampilkan di versi bahasa Jepang.
export type Role = 'center' | 'double-center' | 'senbatsu' | 'participant';
export const roleLabel: Record<Role, L> = { center: l('Center', 'Center', 'センター'), 'double-center': l('Double center', 'Double center', 'Wセンター'), senbatsu: l('Senbatsu', 'Senbatsu', '選抜'), participant: l('Penampil', 'Performer', '参加') };
export interface Song { title: string; original?: string; date: string; release: Text; role: Role; note?: Text; youtube?: string; spotify?: string; src: string[]; featured?: boolean }
const single = (n: number) => l(`Single ke-${n} JKT48`, `JKT48’s ${n}${n === 22 ? 'nd' : n === 23 ? 'rd' : 'th'} single`, `JKT48 ${n}${n === 22 ? 'nd' : n === 23 ? 'rd' : 'th'}シングル`);
const center = (name: string) => l(`Center: ${name}`, `Center: ${name}`, `センター：${name}`);

export const songs: Song[] = [
  { title: 'Andai ’Ku Bukan Idola', original: 'アイドルなんかじゃなかったら', date: '2026-02-04', release: single(27), role: 'center', note: l('Center single pertama Fiony. Saduran dari “Idol Nanka Janakattara” milik AKB48.', 'Fiony’s first time as center of a single. A version of AKB48’s “Idol Nanka Janakattara”.', 'フィオニー初のシングルセンター曲。AKB48「アイドルなんかじゃなかったら」のJKT48版です。'), youtube: 'CZl-mHmdyaA', spotify: 'album/0eIpkNRhkvjZFnik8x8Ao3', src: ['yt-andai', 'jawapos-andai'], featured: true },
  { title: '12 Seconds', original: '12秒', date: '2026-04-25', release: l('Lagu debut Team Love', 'Team Love’s debut song', 'Team Loveのデビュー曲'), role: 'double-center', note: l('Berbagi posisi center dengan Michie. Saduran dari “12byou” milik HKT48.', 'Shared center position with Michie. A version of HKT48’s “12byou”.', 'Michieとのダブルセンター。HKT48「12秒」のJKT48版です。'), youtube: '9iWB3ZuXOz8', spotify: 'album/30M09GOyacWiTMSWS35A9b', src: ['yt-12s', 'idn-12s'], featured: true },
  { title: 'Ayo Senyumlah', date: '2026-10-24', release: single(28), role: 'senbatsu', note: center('Trisha'), youtube: 'U1BDaJkCRKQ', spotify: 'album/1cIQrZqp65UrwJsIAAAHqg', src: ['yt-senyum', 'ggwp-senyum'] },
  { title: 'Oh my pumpkin!', date: '2025-10-24', release: l('Rilisan spesial', 'Special release', '特別リリース'), role: 'participant', youtube: '2rGeXz9IVfA', spotify: 'album/1maVyvb0V2pylb6nX0Xiz5', src: ['yt-pumpkin'] },
  { title: 'Percik Kecil', date: '2025-07-29', release: l('Penampilan live bersama Bernadya', 'Live performance with Bernadya', 'Bernadyaとのライブパフォーマンス'), role: 'participant', youtube: '0aQbmoViyP0', spotify: 'album/3TrKCx9c3yJ7iD7NsIDRAC', src: ['yt-percik'] },
  { title: 'Raja Hati', date: '2025-06-25', release: 'Special Performance Video', role: 'participant', youtube: '-yAnHwpAIMs', spotify: 'album/4FmUnnldetEqJKLoveszcy', src: ['yt-raja'] },
  { title: 'Waktunya Membuktikan', date: '2025-06-13', release: l('Kolaborasi Musikal Keluarga Cemara', 'Collaboration with Musikal Keluarga Cemara', 'ミュージカル「Keluarga Cemara」とのコラボ曲'), role: 'participant', youtube: 'kDZNdxJ3Las', src: ['yt-cemara'] },
  { title: '#KuSangatSuka', original: '#好きなんだ', date: '2025-02-02', release: single(26), role: 'senbatsu', note: l('Peringkat 4 pemilihan member. Center: Feni', '4th in the member election. Center: Feni', '選抜総選挙4位。センター：Feni'), youtube: 'kvhNCk257WY', spotify: 'album/2YDor4BHD2KuUdibIRpO5P', src: ['yt-kss', 'ssk-2024'] },
  { title: 'Laptime Masa Remaja', original: '青春のラップタイム', date: '2024-10-28', release: l('Versi 2024', '2024 version', '2024年版'), role: 'participant', youtube: 'taE4wnmDHhU', spotify: 'album/3PpLCqZn3Aq8pCDU9SNbku', src: ['yt-laptime'] },
  { title: 'Magic Hour', date: '2024-05-09', release: single(25), role: 'senbatsu', youtube: 'mRMQsp90mFM', spotify: 'album/0BNOqDSJgg1DgwrjepPoKj', src: ['yt-magic'] },
  { title: 'Sayonara Crawl', original: 'さよならクロール', date: '2023-10-11', release: single(24), role: 'senbatsu', note: center('Shani'), youtube: '5cy3vDjTfFY', spotify: 'album/1kiZQZRzBLKZXg24w69JaJ', src: ['yt-crawl'] },
  { title: 'Ponytail dan Shu-Shu', original: 'ポニーテールとシュシュ', date: '2023-06-12', release: l('Versi 2023', '2023 version', '2023年版'), role: 'participant', youtube: '2wvqBMjPmqk', spotify: 'album/24PiMLoqmhulIqXpTD8J65', src: ['yt-ponytail'] },
  { title: 'Flying High', date: '2022-06-17', release: single(23), role: 'senbatsu', note: l('Sembilan member', 'Nine members', '9人で歌唱'), youtube: 'eq0s1atl_K0', src: ['yt-flying'] },
  { title: 'Cara Ceroboh untuk Mencinta', date: '2021-03-16', release: single(22), role: 'senbatsu', youtube: '5V19CBzU9nk', src: ['yt-ceroboh', 'jawapos-profil'] },
];

// Lagu unit dan panggung. Sebagian besar hanya tercatat di wiki penggemar.
const unitCenter = l('Center unit', 'Unit center', 'ユニットセンター');
export const stages: { title: string; original?: string; where: Text; role: Text; src: string[] }[] = [
  { title: 'Jika Aku Dipelukmu', original: '抱きしめられたら', where: l('Request Hour 2026, bersama Oniel dan Lulu', 'Request Hour 2026, with Oniel and Lulu', 'リクエストアワー2026（Oniel、Luluと）'), role: roleLabel.center, src: ['idn-rh'] },
  { title: 'Hubungan Kau dan Aku', original: '君と僕の関係', where: l('Request Hour 2026, bersama Elin', 'Request Hour 2026, with Elin', 'リクエストアワー2026（Elinと）'), role: l('Duet', 'Duet', 'デュエット'), src: ['idn-rh'] },
  { title: 'Kuchi Utsushi no Chocolate', original: '口移しのチョコレート', where: l('Setlist Itadaki♡Love, Team Love', 'Itadaki♡Love setlist, Team Love', 'Team Love「Itadaki♡Love」公演'), role: unitCenter, src: ['fandom'] },
  { title: 'Finland Miracle', original: 'フィンランド・ミラクル', where: l('Setlist Cara Meminum Ramune, Team Love', 'Cara Meminum Ramune setlist, Team Love', 'Team Love「ラムネの飲み方」公演'), role: unitCenter, src: ['fandom'] },
  { title: 'Choco no Yukue', original: 'チョコの行方', where: l('Setlist Sambil Menggandeng Erat Tanganku', 'Sambil Menggandeng Erat Tanganku setlist', '「手をつなぎながら」公演'), role: unitCenter, src: ['fandom'] },
  { title: 'Pundak Kanan (Migikata)', original: '右肩', where: 'Waiting Stage Fly! Team T', role: l('Solo', 'Solo', 'ソロ'), src: ['fandom'] },
];

export const spotifyEmbeds: { title: string; by: Text; path: string; text: Text; src: string[] }[] = [
  { title: 'Songs to Heal a Bad Day', by: l('Playlist Fiony, diterbitkan akun JKT48', 'Fiony’s playlist, published by the JKT48 account', 'フィオニーのプレイリスト（JKT48アカウントが公開）'), path: 'playlist/4U2zlAqhmSzNbZc454rUX4', text: l('Lagu-lagu untuk hari yang berat, dari BTS, IU, dan Taeyeon sampai Taylor Swift, Aimyon, dan JKT48.', 'Songs for a hard day, from BTS, IU, and Taeyeon to Taylor Swift, Aimyon, and JKT48.', 'つらい日に聴きたい曲を集めたプレイリスト。BTS、IU、テヨン、テイラー・スウィフト、あいみょん、JKT48などが並びます。'), src: ['spotify-playlist'] },
  { title: 'JKT48', by: l('Halaman artis resmi', 'Official artist page', '公式アーティストページ'), path: 'artist/2l8I5pWUnfF7bMK1z6EJRk', text: l('Semua rilisan JKT48, termasuk dua lagu dengan Fiony sebagai center.', 'All JKT48 releases, including two songs with Fiony as center.', 'フィオニーのセンター曲2曲を含む、JKT48の全リリース。'), src: ['spotify-artist'] },
];
