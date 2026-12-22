import { l, type Lang, type Text } from '../i18n/lang';
// Jadwal teater. Acara yang tanggalnya sudah lewat otomatis disembunyikan di browser pengunjung.
export const theater: { name: string; address: Text[]; access: Text[]; links: { label: Text; url: string }[]; src: string[] } = {
  name: 'JKT48 Theater',
  address: [l('fX Sudirman lantai F4', 'fX Sudirman, 4th floor', 'fX Sudirman 4階'), 'Jl. Jend. Sudirman Pintu Satu Senayan', l('Jakarta Selatan', 'South Jakarta, Indonesia', 'インドネシア・南ジャカルタ')],
  access: [l('MRT: Stasiun Istora Mandiri', 'MRT: Istora Mandiri station', 'MRT：Istora Mandiri駅'), l('Transjakarta: Halte Gelora Bung Karno 2', 'Transjakarta: Gelora Bung Karno 2 stop', 'トランスジャカルタ：Gelora Bung Karno 2停留所'), l('Parkir: gedung fX', 'Parking: fX building', '駐車場：fXビル内')],
  links: [
    { label: l('Jadwal pertunjukan', 'Show schedule', '公演日程'), url: 'https://jkt48.com/schedule' },
    { label: l('Cara beli tiket', 'How to buy tickets', 'チケット購入方法'), url: 'https://jkt48.com/how-to-purchase' },
  ],
  src: ['jkt48-theater'],
};
export const eventsVerified = '2026-12-22';
export const eventsNote = l(
  'Nama Fiony belum ada di lineup lima pertunjukan ini menurut daftar yang dimuat IDN Times pada 18 Desember. Lineup bisa berubah, jadi cek situs resmi sebelum membeli tiket.',
  'Fiony was not in the lineup for these five shows in the list IDN Times published on 18 December. Lineups can change, so check the official site before buying tickets.',
  '12月18日にIDN Timesが掲載した出演者リストでは、この5公演にフィオニーの名前はありません。出演者は変わることがあるため、チケット購入前に公式サイトをご確認ください。');
// time: jam WIB (UTC+7). Versi Jepang juga menampilkan waktu Jepang (WIB + 2 jam).
const jst = (t: string) => `${Number(t.slice(0, 2)) + 2}${t.slice(2)}`;
export const formatTime = (time: string, lang: Lang) => lang === 'ja' ? `現地${time}（日本時間${jst(time)}）` : `${lang === 'id' ? time.replace(':', '.') : time} WIB`;
export const events: { date: string; time: string; title: string; by: Text }[] = [
  { date: '2026-12-23', time: '19:00', title: 'Kira-Kira Girls', by: l('Trainee', 'Trainees', '研究生') },
  { date: '2026-12-26', time: '14:00', title: 'Kira-Kira Girls', by: l('Trainee', 'Trainees', '研究生') },
  { date: '2026-12-26', time: '19:00', title: 'Pertaruhan Cinta', by: 'JKT48' },
  { date: '2026-12-27', time: '16:00', title: 'Pajama Drive', by: l('Trainee', 'Trainees', '研究生') },
  { date: '2026-12-28', time: '19:00', title: 'Pertaruhan Cinta', by: 'JKT48' },
];
