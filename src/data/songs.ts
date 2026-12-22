// role: center | double-center | senbatsu (formasi utama single) | participant (lagu di luar single utama)
// Semua judul di sini adalah rilisan grup JKT48, bukan rilisan solo Fiony.
export type Role = 'center' | 'double-center' | 'senbatsu' | 'participant';
export const roleLabel: Record<Role, string> = { center: 'Center', 'double-center': 'Double center', senbatsu: 'Senbatsu', participant: 'Penampil' };
export interface Song { title: string; date: string; release: string; role: Role; note?: string; youtube?: string; spotify?: string; src: string[]; featured?: boolean }

export const songs: Song[] = [
  { title: "Andai ’Ku Bukan Idola", date: '2026-02-04', release: 'Single ke-27 JKT48', role: 'center', note: 'Center single pertama Fiony. Saduran dari “Idol Nanka Janakattara” milik AKB48.', youtube: 'CZl-mHmdyaA', spotify: 'album/0eIpkNRhkvjZFnik8x8Ao3', src: ['yt-andai', 'jawapos-andai'], featured: true },
  { title: '12 Seconds', date: '2026-04-25', release: 'Lagu debut Team Love', role: 'double-center', note: 'Berbagi posisi center dengan Michie. Saduran dari “12byou” milik HKT48.', youtube: '9iWB3ZuXOz8', spotify: 'album/30M09GOyacWiTMSWS35A9b', src: ['yt-12s', 'idn-12s'], featured: true },
  { title: 'Ayo Senyumlah', date: '2026-10-24', release: 'Single ke-28 JKT48', role: 'senbatsu', note: 'Center: Trisha', youtube: 'U1BDaJkCRKQ', spotify: 'album/1cIQrZqp65UrwJsIAAAHqg', src: ['yt-senyum', 'ggwp-senyum'] },
  { title: 'Oh my pumpkin!', date: '2025-10-24', release: 'Rilisan spesial', role: 'participant', youtube: '2rGeXz9IVfA', spotify: 'album/1maVyvb0V2pylb6nX0Xiz5', src: ['yt-pumpkin'] },
  { title: 'Percik Kecil', date: '2025-07-29', release: 'Penampilan live bersama Bernadya', role: 'participant', youtube: '0aQbmoViyP0', spotify: 'album/3TrKCx9c3yJ7iD7NsIDRAC', src: ['yt-percik'] },
  { title: 'Raja Hati', date: '2025-06-25', release: 'Special Performance Video', role: 'participant', youtube: '-yAnHwpAIMs', spotify: 'album/4FmUnnldetEqJKLoveszcy', src: ['yt-raja'] },
  { title: 'Waktunya Membuktikan', date: '2025-06-13', release: 'Kolaborasi Musikal Keluarga Cemara', role: 'participant', youtube: 'kDZNdxJ3Las', src: ['yt-cemara'] },
  { title: '#KuSangatSuka', date: '2025-02-02', release: 'Single ke-26 JKT48', role: 'senbatsu', note: 'Peringkat 4 pemilihan member. Center: Feni', youtube: 'kvhNCk257WY', spotify: 'album/2YDor4BHD2KuUdibIRpO5P', src: ['yt-kss', 'ssk-2024'] },
  { title: 'Laptime Masa Remaja', date: '2024-10-28', release: 'Versi 2024', role: 'participant', youtube: 'taE4wnmDHhU', spotify: 'album/3PpLCqZn3Aq8pCDU9SNbku', src: ['yt-laptime'] },
  { title: 'Magic Hour', date: '2024-05-09', release: 'Single ke-25 JKT48', role: 'senbatsu', youtube: 'mRMQsp90mFM', spotify: 'album/0BNOqDSJgg1DgwrjepPoKj', src: ['yt-magic'] },
  { title: 'Sayonara Crawl', date: '2023-10-11', release: 'Single ke-24 JKT48', role: 'senbatsu', note: 'Center: Shani', youtube: '5cy3vDjTfFY', spotify: 'album/1kiZQZRzBLKZXg24w69JaJ', src: ['yt-crawl'] },
  { title: 'Ponytail dan Shu-Shu', date: '2023-06-12', release: 'Versi 2023', role: 'participant', youtube: '2wvqBMjPmqk', spotify: 'album/24PiMLoqmhulIqXpTD8J65', src: ['yt-ponytail'] },
  { title: 'Flying High', date: '2022-06-17', release: 'Single ke-23 JKT48', role: 'senbatsu', note: 'Sembilan member', youtube: 'eq0s1atl_K0', src: ['yt-flying'] },
  { title: 'Cara Ceroboh untuk Mencinta', date: '2021-03-16', release: 'Single ke-22 JKT48', role: 'senbatsu', youtube: '5V19CBzU9nk', src: ['yt-ceroboh', 'jawapos-profil'] },
];

// Lagu unit dan panggung. Sebagian besar hanya tercatat di wiki penggemar.
export const stages: { title: string; where: string; role: string; src: string[] }[] = [
  { title: 'Jika Aku Dipelukmu', where: 'Request Hour 2026, bersama Oniel dan Lulu', role: 'Center', src: ['idn-rh'] },
  { title: 'Hubungan Kau dan Aku', where: 'Request Hour 2026, bersama Elin', role: 'Duet', src: ['idn-rh'] },
  { title: 'Kuchi Utsushi no Chocolate', where: 'Setlist Itadaki♡Love, Team Love', role: 'Center unit', src: ['fandom'] },
  { title: 'Finland Miracle', where: 'Setlist Cara Meminum Ramune, Team Love', role: 'Center unit', src: ['fandom'] },
  { title: 'Choco no Yukue', where: 'Setlist Sambil Menggandeng Erat Tanganku', role: 'Center unit', src: ['fandom'] },
  { title: 'Pundak Kanan (Migikata)', where: 'Waiting Stage Fly! Team T', role: 'Solo', src: ['fandom'] },
];

export const spotifyEmbeds = [
  { title: 'Songs to Heal a Bad Day', by: 'Playlist Fiony, diterbitkan akun JKT48', path: 'playlist/4U2zlAqhmSzNbZc454rUX4', text: 'Lagu-lagu untuk hari yang berat, dari BTS, IU, dan Taeyeon sampai Taylor Swift, Aimyon, dan JKT48.', src: ['spotify-playlist'] },
  { title: 'JKT48', by: 'Halaman artis resmi', path: 'artist/2l8I5pWUnfF7bMK1z6EJRk', text: 'Semua rilisan JKT48, termasuk dua lagu dengan Fiony sebagai center.', src: ['spotify-artist'] },
];
