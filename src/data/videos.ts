// Video selain MV utama. Tambahkan ID YouTube, judul, kategori, dan tanggal terbit.
export interface Video { id: string; title: string; category: string; date: string; channel: string }
export const videos: Video[] = [
  { id: 'aOgTX9-crmg', title: "Andai ’Ku Bukan Idola (Performance MV)", category: 'Penampilan', date: '2026-02-15', channel: 'JKT48' },
  { id: '_R8561X2GIg', title: 'Shonichi Itadaki♥Love, Team Love', category: 'Penampilan', date: '2026-05-08', channel: 'JKT48' },
  { id: 'pIxXbAif6C0', title: '12 Seconds: Behind the Scenes', category: 'Di balik layar', date: '2026-04-26', channel: 'JKT48' },
  { id: 'YRN27jDMnfw', title: 'Fiony di Pemilihan Member Single ke-26', category: 'Pemilihan member', date: '2024-08-30', channel: 'JKT48' },
  { id: 'MXArqJJqTBQ', title: 'JKT48 Flying High: Fiony Alveria', category: 'Teaser', date: '2022-06-07', channel: 'JKT48' },
  { id: 'kfz9Irzd-_w', title: '[ASMR] Keripik Mana yang Suaranya Paling Merdu?!', category: 'Hiburan', date: '2021-09-07', channel: 'JKT48 TV' },
  { id: 't6jJyPvbDDY', title: '[Rumah Uma] Fiony Alveria Berawal dari Coba-coba', category: 'Wawancara', date: '2020-05-10', channel: 'JKT48' },
  { id: '_E6RKrEX2bI', title: 'Fiony di Pemilihan Single Original JKT48', category: 'Pemilihan member', date: '2019-09-14', channel: 'JKT48' },
  { id: 'SjNYQIw1TOA', title: 'Profil Generasi 8: Fiony Alveria', category: 'Perkenalan', date: '2019-09-06', channel: 'JKT48' },
];
