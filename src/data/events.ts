// Jadwal teater. Acara yang tanggalnya sudah lewat otomatis disembunyikan di browser pengunjung.
export const theater = {
  name: 'JKT48 Theater',
  address: ['fX Sudirman lantai F4', 'Jl. Jend. Sudirman Pintu Satu Senayan', 'Jakarta Selatan'],
  access: ['MRT: Stasiun Istora Mandiri', 'Transjakarta: Halte Gelora Bung Karno 2', 'Parkir: gedung fX'],
  links: [
    { label: 'Jadwal pertunjukan', url: 'https://jkt48.com/schedule' },
    { label: 'Cara beli tiket', url: 'https://jkt48.com/how-to-purchase' },
    { label: 'Tentang teater', url: 'https://jkt48.com/theater' },
  ],
  src: ['jkt48-theater'],
};
export const eventsVerified = '2026-12-22';
export const eventsNote = 'Nama Fiony belum ada di lineup lima pertunjukan ini menurut daftar yang dimuat IDN Times pada 18 Desember. Lineup bisa berubah, jadi cek situs resmi sebelum membeli tiket.';
export const events: { date: string; time: string; title: string; by: string }[] = [
  { date: '2026-12-23', time: '19.00 WIB', title: 'Kira-Kira Girls', by: 'Trainee' },
  { date: '2026-12-26', time: '14.00 WIB', title: 'Kira-Kira Girls', by: 'Trainee' },
  { date: '2026-12-26', time: '19.00 WIB', title: 'Pertaruhan Cinta', by: 'JKT48' },
  { date: '2026-12-27', time: '16.00 WIB', title: 'Pajama Drive', by: 'Trainee' },
  { date: '2026-12-28', time: '19.00 WIB', title: 'Pertaruhan Cinta', by: 'JKT48' },
];
