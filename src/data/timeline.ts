// Perjalanan karier dibagi menjadi empat gerakan, seperti sebuah simfoni.
// Untuk menambah momen baru: tambahkan satu objek di `milestones`. Urutannya diatur otomatis menurut tanggal.
export interface Movement { id: string; numeral: string; tempo: string; title: string; years: string; intro: string }
export interface Milestone { movement: string; date: string; dateLabel: string; title: string; text: string; src: string[]; video?: string; highlight?: boolean; upcoming?: boolean }

export const movements: Movement[] = [
  { id: 'academy', numeral: 'I', tempo: 'Andante', title: 'Academy', years: '2019–2020', intro: 'Langkah pertama sebagai trainee generasi 8.' },
  { id: 'team-t', numeral: 'II', tempo: 'Allegretto', title: 'Team T', years: '2020–2021', intro: 'Menjadi member inti untuk pertama kalinya.' },
  { id: 'new-era', numeral: 'III', tempo: 'Cantabile', title: 'New Era', years: '2021–2025', intro: 'Lima single dan suara penggemar yang makin besar.' },
  { id: 'fight', numeral: 'IV', tempo: 'Allegro con amore', title: 'JKT48 FIGHT!', years: '2026–sekarang', intro: 'Center, Team Love, lalu ban kapten.' },
];

export const milestones: Milestone[] = [
  { movement: 'academy', date: '2019-04-27', dateLabel: '27 April 2019', title: 'Diperkenalkan sebagai generasi 8', text: 'Fiony tampil di hadapan publik di acara JKT48 Request Hour 2019 dan memulai masa latihan di Academy Class B.', src: ['kumparan', 'jawapos-profil'], video: 'SjNYQIw1TOA' },
  { movement: 'academy', date: '2019-06-30', dateLabel: '30 Juni 2019', title: 'Naik ke Academy Class A', text: 'Promosi pertama datang sekitar dua bulan setelah diperkenalkan.', src: ['kumparan', 'jawapos-profil'] },
  { movement: 'team-t', date: '2020-06-02', dateLabel: '2 Juni 2020', title: 'Masuk Team T', text: 'Fiony resmi menjadi member inti dan dipercaya sebagai center Team T.', src: ['kumparan', 'idn-kapten'], highlight: true },
  { movement: 'new-era', date: '2021-03-12', dateLabel: '12 Maret 2021', title: 'Formasi baru JKT48', text: 'Sistem tim dihapus dan semua member melebur dalam satu formasi. Beberapa hari kemudian, MV single ke-22 “Cara Ceroboh untuk Mencinta” dirilis.', src: ['jawapos-profil', 'yt-ceroboh'], video: '5V19CBzU9nk' },
  { movement: 'new-era', date: '2022-06-17', dateLabel: '17 Juni 2022', title: 'Satu dari sembilan penampil “Flying High”', text: 'Single ke-23 ini merupakan single orisinal kedua JKT48 dan hanya dibawakan sembilan member.', src: ['yt-flying'], video: 'eq0s1atl_K0' },
  { movement: 'new-era', date: '2023-10-11', dateLabel: '11 Oktober 2023', title: '“Sayonara Crawl”', text: 'Fiony kembali masuk senbatsu, kali ini di single dengan Shani Indira Natio sebagai center.', src: ['yt-crawl'], video: '5cy3vDjTfFY' },
  { movement: 'new-era', date: '2024-05-09', dateLabel: '9 Mei 2024', title: '“Magic Hour”', text: 'Bagian dari senbatsu single orisinal ketiga JKT48.', src: ['yt-magic', 'rri-senyum'], video: 'mRMQsp90mFM' },
  { movement: 'new-era', date: '2024-12-15', dateLabel: '15 Desember 2024', title: 'Peringkat 4 di pemilihan member', text: 'Pemilihan Member Single ke-26 ditutup dengan 103.818 suara untuk Fiony. Di pemilihan sebelumnya, namanya belum masuk peringkat.', src: ['ssk-2024', 'jawapos-profil'], highlight: true, video: 'YRN27jDMnfw' },
  { movement: 'new-era', date: '2025-02-02', dateLabel: '2 Februari 2025', title: '“#KuSangatSuka”', text: 'Single hasil pemilihan member dirilis dengan Feni sebagai center dan Fiony di urutan keempat.', src: ['yt-kss'], video: 'kvhNCk257WY' },
  { movement: 'new-era', date: '2025-10-05', dateLabel: '5 Oktober 2025', title: 'Setlist orisinal “Pertaruhan Cinta”', text: 'Fiony masuk lineup hari pertama setlist teater orisinal JKT48.', src: ['yt-pertaruhan', 'fandom'], video: 'haPAVXVRXLk' },
  { movement: 'fight', date: '2026-01-01', dateLabel: '1 Januari 2026', title: 'Terpilih sebagai center single ke-27', text: 'Lewat pengumuman di hari pertama tahun baru, Fiony mendapat posisi center single untuk pertama kalinya.', src: ['idn-biodata', 'jawapos-profil'] },
  { movement: 'fight', date: '2026-02-04', dateLabel: '4 Februari 2026', title: '“Andai ’Ku Bukan Idola” dirilis', text: 'Single ini terbit tepat di hari ulang tahun Fiony yang ke-24. Video musiknya diambil di Jepang.', src: ['yt-andai', 'jawapos-andai'], video: 'CZl-mHmdyaA', highlight: true },
  { movement: 'fight', date: '2026-04-25', dateLabel: '25 April 2026', title: 'Debut Team Love', text: 'Setlist Itadaki♡Love dibuka dengan Fiony sebagai global center. Di hari yang sama, “12 Seconds” dirilis dengan Fiony dan Michie sebagai double center.', src: ['idn-itadaki', 'yt-12s'], video: '9iWB3ZuXOz8', highlight: true },
  { movement: 'fight', date: '2026-06-13', dateLabel: '13 Juni 2026', title: 'Lima lagu di Request Hour 2026', text: 'Fiony termasuk tiga member inti yang paling banyak tampil. Ia menjadi center di “Jika Aku Dipelukmu”.', src: ['idn-rh-5', 'idn-rh'] },
  { movement: 'fight', date: '2026-10-24', dateLabel: '24 Oktober 2026', title: '“Ayo Senyumlah”', text: 'Single ke-28 JKT48 dibawakan 40 member inti, dengan Trisha sebagai center.', src: ['yt-senyum', 'ggwp-senyum'], video: 'U1BDaJkCRKQ' },
  { movement: 'fight', date: '2026-12-19', dateLabel: '19 Desember 2026', title: 'Kapten Team Love', text: 'Pengumuman ini disampaikan di konser AYO SENYUMLAH, perayaan 15 tahun JKT48 di Graha UNESA, Surabaya.', src: ['jawapos-kapten', 'rri-konser', 'idn-kapten'], highlight: true },
  { movement: 'fight', date: '2027-01-01', dateLabel: 'Awal 2027', title: 'Memerankan Anzu', text: 'Fiony menjadi salah satu dari 10 pemeran serial “Love Live! School Idol Musical JKT48 Ver.” yang dijadwalkan tayang di YouTube JKT48.', src: ['jkt48-musical'], upcoming: true },
];
