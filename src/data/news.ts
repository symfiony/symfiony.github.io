// Kabar terbaru. `date` adalah tanggal terbit sumber. kind: official = pengumuman JKT48, media = pemberitaan pihak ketiga
export interface News { date: string; title: string; text: string; kind: 'official' | 'media'; src: string }
export const news: News[] = [
  { date: '2026-12-21', title: 'Fiony memerankan Anzu di serial Love Live! versi JKT48', text: 'JKT48 mengumumkan 10 pemeran “Love Live! School Idol Musical JKT48 Ver.” Serialnya dijadwalkan tayang awal 2027 di YouTube JKT48 dan direncanakan berlanjut ke panggung teater.', kind: 'official', src: 'jkt48-musical' },
  { date: '2026-12-21', title: 'Fiony, Marsha, dan Christy jadi kapten tim', text: 'Kapten untuk Team Love, Team Dream, dan Team Passion diumumkan di konser ulang tahun ke-15 JKT48 pada 19 Desember.', kind: 'media', src: 'jawapos-kapten' },
  { date: '2026-12-20', title: 'Lagu baru untuk Team Love', text: '“Bahkan di Sini pun Ada Malaikat” diperkenalkan di konser yang sama. Versi aslinya berasal dari pertunjukan NMB48 Team N.', kind: 'media', src: 'rri-konser' },
  { date: '2026-10-26', title: 'Tiga anggota baru Team Love mulai 1 Januari 2027', text: 'Virgi, Maira, dan Ekin dari generasi 13 akan dipromosikan menjadi member inti dan bergabung dengan tim Fiony.', kind: 'media', src: 'idn-gen13' },
  { date: '2026-10-24', title: 'MV “Ayo Senyumlah” dirilis', text: 'Single ke-28 JKT48 menampilkan seluruh member inti, termasuk Fiony.', kind: 'official', src: 'yt-senyum' },
];
