import { l, type Lang, type Text } from '../i18n/lang';
import auto from './auto/schedule.json';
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
// time: jam WIB (UTC+7). Versi Jepang juga menampilkan waktu Jepang (WIB + 2 jam).
const jst = (t: string) => `${Number(t.slice(0, 2)) + 2}${t.slice(2)}`;
export const formatTime = (time: string, lang: Lang) => lang === 'ja' ? `現地${time}（日本時間${jst(time)}）` : `${lang === 'id' ? time.replace(':', '.') : time} WIB`;

// Jadwal berasal dari src/data/auto/schedule.json, yang diisi otomatis oleh `npm run update`. Jangan diubah manual.
export interface Show { link: string; date: string; time: string | null; title: string; team: string | null; fiony: boolean | null }
export const schedule = auto as { checked: string; shows: Show[] };
const teams: Record<string, Text> = { TRAINEE: l('Trainee', 'Trainees', '研究生'), LOVE: 'Team Love', DREAM: 'Team Dream', PASSION: 'Team Passion', JKT48: 'JKT48' };
export const teamName = (team: string | null): Text => (team ? (teams[team] ?? team) : 'JKT48');
