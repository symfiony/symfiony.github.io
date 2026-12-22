// Registri sumber. Setiap fakta di file data lain merujuk ke `id` di sini.
// type: official = JKT48 / akun Fiony, media = media berita, community = wiki atau komunitas penggemar
export type SourceType = 'official' | 'media' | 'community';
export interface Source { id: string; title: string; publisher: string; url: string; type: SourceType; published?: string; checked: string; note?: string }

const yt = (v: string) => `https://www.youtube.com/watch?v=${v}`;
const C = '2026-12-22';

export const sources: Source[] = [
  { id: 'jkt48-profile', title: 'Profil member: Fiony Alveria', publisher: 'JKT48', url: 'https://jkt48.com/member/detail?member=fiony-alveria-91&type=LOVE', type: 'official', checked: C, note: 'Tanggal lahir 4 Februari 2002, tinggi 164, golongan darah O, Team Love.' },
  { id: 'jkt48-musical', title: 'Informasi Mengenai School Idol Musical, Kolaborasi JKT48 & Love Live! Series', publisher: 'JKT48', url: 'https://jkt48.com/news/informasi-mengenai-school-idol-musical-kolaborasi-jkt48-love-live-series', type: 'official', published: '2026-12-21', checked: C },
  { id: 'jkt48-theater', title: 'Theater JKT48: alamat dan akses', publisher: 'JKT48', url: 'https://jkt48.com/theater', type: 'official', checked: C },
  { id: 'jkt48-schedule', title: 'Jadwal JKT48', publisher: 'JKT48', url: 'https://jkt48.com/schedule', type: 'official', checked: C },
  { id: 'ssk-2024', title: 'Hasil akhir Pemilihan Member Single ke-26', publisher: 'JKT48', url: 'https://ssk.jkt48.com/2024/id/final-result', type: 'official', published: '2024-12-15', checked: C, note: 'Peringkat 4 dengan 103.818 suara.' },
  { id: 'x-pinned', title: 'Postingan tersemat Fiony di X', publisher: 'Fiony Alveria Tantri', url: 'https://x.com/A_FionyJKT48/status/1151838394000916480', type: 'official', published: '2019-07-18', checked: C },
  { id: 'spotify-playlist', title: 'JKT48 Fiony [Songs to Heal a Bad Day]', publisher: 'JKT48 di Spotify', url: 'https://open.spotify.com/playlist/4U2zlAqhmSzNbZc454rUX4', type: 'official', checked: C, note: 'Dibuat oleh akun JKT48, dengan pesan dari Fiony di deskripsinya.' },
  { id: 'spotify-artist', title: 'Diskografi JKT48', publisher: 'JKT48 di Spotify', url: 'https://open.spotify.com/artist/2l8I5pWUnfF7bMK1z6EJRk', type: 'official', checked: C },
  { id: 'yt-andai', title: "[MV] Andai ’Ku Bukan Idola", publisher: 'JKT48 di YouTube', url: yt('CZl-mHmdyaA'), type: 'official', published: '2026-02-04', checked: C },
  { id: 'yt-12s', title: '[MV] 12 Seconds', publisher: 'JKT48 di YouTube', url: yt('9iWB3ZuXOz8'), type: 'official', published: '2026-04-25', checked: C },
  { id: 'yt-senyum', title: '[MV] Ayo Senyumlah', publisher: 'JKT48 di YouTube', url: yt('U1BDaJkCRKQ'), type: 'official', published: '2026-10-24', checked: C },
  { id: 'yt-kss', title: '[MV] #KuSangatSuka', publisher: 'JKT48 di YouTube', url: yt('kvhNCk257WY'), type: 'official', published: '2025-02-02', checked: C },
  { id: 'yt-magic', title: '[MV] Magic Hour', publisher: 'JKT48 di YouTube', url: yt('mRMQsp90mFM'), type: 'official', published: '2024-05-09', checked: C },
  { id: 'yt-crawl', title: '[MV] Sayonara Crawl', publisher: 'JKT48 di YouTube', url: yt('5cy3vDjTfFY'), type: 'official', published: '2023-10-11', checked: C },
  { id: 'yt-flying', title: '[MV] Flying High', publisher: 'JKT48 di YouTube', url: yt('eq0s1atl_K0'), type: 'official', published: '2022-06-17', checked: C, note: 'Deskripsi video menyebut sembilan member penampil, termasuk Fiony.' },
  { id: 'yt-ceroboh', title: '[MV] Cara Ceroboh untuk Mencinta', publisher: 'JKT48 di YouTube', url: yt('5V19CBzU9nk'), type: 'official', published: '2021-03-16', checked: C },
  { id: 'yt-ponytail', title: '[MV] Ponytail dan Shu-Shu', publisher: 'JKT48 di YouTube', url: yt('2wvqBMjPmqk'), type: 'official', published: '2023-06-12', checked: C },
  { id: 'yt-laptime', title: '[MV] Laptime Masa Remaja (2024 Version)', publisher: 'JKT48 di YouTube', url: yt('taE4wnmDHhU'), type: 'official', published: '2024-10-28', checked: C },
  { id: 'yt-cemara', title: '[MV] Waktunya Membuktikan', publisher: 'JKT48 di YouTube', url: yt('kDZNdxJ3Las'), type: 'official', published: '2025-06-13', checked: C },
  { id: 'yt-raja', title: 'Raja Hati: Special Performance Video', publisher: 'JKT48 di YouTube', url: yt('-yAnHwpAIMs'), type: 'official', published: '2025-06-25', checked: C },
  { id: 'yt-percik', title: 'Percik Kecil, live di Special Concert FULL HOUSE', publisher: 'JKT48 di YouTube', url: yt('0aQbmoViyP0'), type: 'official', published: '2025-07-29', checked: C },
  { id: 'yt-pumpkin', title: '[MV] Oh my pumpkin!', publisher: 'JKT48 di YouTube', url: yt('2rGeXz9IVfA'), type: 'official', published: '2025-10-24', checked: C },
  { id: 'yt-pertaruhan', title: 'Teaser setlist orisinal “Pertaruhan Cinta”', publisher: 'JKT48 di YouTube', url: yt('haPAVXVRXLk'), type: 'official', published: '2025-09-05', checked: C },
  { id: 'jawapos-kapten', title: 'JKT48 Tunjuk Fiony, Marsha, dan Christy Jadi Kapten Tim', publisher: 'Jawa Pos', url: 'https://www.jawapos.com/music-movie/2612210117/rayakan-15-tahun-di-surabaya-jkt48-tunjuk-fiony-marsha-dan-christy-jadi-kapten-tim', type: 'media', published: '2026-12-21', checked: C },
  { id: 'rri-konser', title: 'Konser 15 Tahun JKT48 Hadirkan Lagu Baru dan Umumkan Sejumlah Agenda 2027', publisher: 'RRI', url: 'https://rri.co.id/bogor/hiburan/2994503/konser-15-tahun-jkt48-hadirkan-lagu-baru-dan-umumkan-sejumlah-agenda-2027', type: 'media', published: '2026-12-20', checked: C },
  { id: 'idn-kapten', title: 'Profil 3 Member JKT48 yang Jadi Kapten', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/profil-3-member-jkt48-yang-jadi-kapten-team-passion-love-dream-00-pb72b-z7bm8p', type: 'media', published: '2026-12-21', checked: C },
  { id: 'jawapos-profil', title: 'Profil Fiony JKT48, Perjalanan 6 Tahun hingga Center Pertama', publisher: 'Jawa Pos', url: 'https://www.jawapos.com/music-movie/017022380/profil-fiony-jkt48-perjalanan-6-tahun-hingga-center-pertama-di-single-ke-27-andai-ku-bukan-idola', type: 'media', published: '2026-01-02', checked: C, note: 'Menulis tanggal pengumuman single ke-27 sebagai 1 Desember 2025. IDN Times mencatat 1 Januari 2026, dan tanggal itu yang dipakai.' },
  { id: 'idn-biodata', title: 'Biodata dan Profil Fiony JKT48, Jadi Center Single Ke-27', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/biodata-dan-profil-fiony-jkt48-00-pb72b-czw62m', type: 'media', published: '2026-01-03', checked: C },
  { id: 'jawapos-andai', title: 'Debut Center Fiony! JKT48 Rilis MV Andai Ku Bukan Idola', publisher: 'Jawa Pos', url: 'https://www.jawapos.com/music-movie/017154855/debut-center-fiony-jkt48-rilis-mv-andai-ku-bukan-idola-bareng-oguri-yui-di-teater-akb48', type: 'media', published: '2026-02-04', checked: C },
  { id: 'idn-itadaki', title: 'Daftar Lagu di Setlist Itadaki Love', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/daftar-lagu-setlist-itadaki-love-jkt48-team-love-00-pb72b-zyzsh9', type: 'media', published: '2026-04-27', checked: C },
  { id: 'idn-12s', title: 'Makna Lirik Lagu 12 Seconds JKT48 Team Love', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/lirik-lagu-12-seconds-jkt48-tim-love-dan-maknanya-00-6x7yf-pwtbdf', type: 'media', published: '2026-04-25', checked: C },
  { id: 'idn-rh', title: 'Fakta Request Hour JKT48 2026', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/fakta-request-hour-jkt48-2026-c1c2-01-hjrfk-5bc43g', type: 'media', published: '2026-06-15', checked: C },
  { id: 'idn-rh-5', title: 'Member yang Paling Banyak Tampil di Request Hour 2026', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/siapa-member-jkt48-yang-paling-banyak-perform-di-request-hour-2026-c1c2-01-mlsfx-rd629j', type: 'media', published: '2026-06-15', checked: C },
  { id: 'rri-senyum', title: 'JKT48 Rilis Single dan MV “Ayo Senyumlah”', publisher: 'RRI', url: 'https://rri.co.id/bogor/hiburan/2839475/jkt48-rilis-single-dan-mv-ayo-senyumlah', type: 'media', published: '2026-10-25', checked: C },
  { id: 'ggwp-senyum', title: 'Fakta Lagu Ayo Senyumlah', publisher: 'GGWP.ID', url: 'https://www.ggwp.id/entertainment/trend/fakta-lagu-ayo-senyumlah-jkt48-f93e01-00-q533n-fkxcsz', type: 'media', published: '2026-11-13', checked: C },
  { id: 'idn-gen13', title: 'Empat Pengumuman di Meet and Greet Ayo Senyumlah', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/pengumuman-penting-di-meet-and-greet-ayo-senyumlah-jkt48-c1c2-01-hjrfk-tw938c', type: 'media', published: '2026-10-26', checked: C },
  { id: 'idn-jadwal', title: 'Jadwal Pertunjukan Teater JKT48 hingga Akhir Tahun 2026', publisher: 'IDN Times', url: 'https://www.idntimes.com/hype/entertainment/jadwal-pertunjukan-teater-jkt48-hingga-akhir-tahun-2026-c1c2-01-hjrfk-v9vs0n', type: 'media', published: '2026-12-18', checked: C },
  { id: 'kumparan', title: 'Biodata Fiony JKT48', publisher: 'kumparan', url: 'https://kumparan.com/profil-tokoh/biodata-fiony-jkt48-member-berdarah-jepang-yang-ahli-gambar-235T4Twlxje', type: 'media', checked: C },
  { id: 'fandom', title: 'Fiony Alveria', publisher: 'AKB48 Wiki (Fandom)', url: 'https://akb48.fandom.com/wiki/Fiony_Alveria', type: 'community', checked: C, note: 'Dipakai untuk daftar unit teater dan detail yang tidak ada di sumber resmi.' },
  { id: 'fandom-teamlove', title: 'Team Love', publisher: 'AKB48 Wiki (Fandom)', url: 'https://akb48.fandom.com/wiki/Team_Love', type: 'community', checked: C },
];

export const sourceIndex = new Map(sources.map((s, i) => [s.id, { ...s, n: i + 1 }]));
