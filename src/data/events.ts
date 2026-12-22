import { l, type Text } from '../i18n/lang';
// Alamat dan akses teater. Jadwal tidak disalin ke sini karena cepat berubah, jadi pengunjung diarahkan ke jadwal resmi.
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
