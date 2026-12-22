import { l, type Text } from '../i18n/lang';
// Video selain MV utama. Tambahkan ID YouTube, judul, kategori, dan tanggal terbit.
export interface Video { id: string; title: Text; category: Text; date: string; channel: string }
const perform = l('Penampilan', 'Performance', 'パフォーマンス');
const election = l('Pemilihan member', 'Member election', '選抜総選挙');
export const videos: Video[] = [
  { id: 'aOgTX9-crmg', title: 'Andai ’Ku Bukan Idola (Performance MV)', category: perform, date: '2026-02-15', channel: 'JKT48' },
  { id: '_R8561X2GIg', title: l('Shonichi Itadaki♥Love, Team Love', 'Itadaki♥Love opening day, Team Love', 'Team Love「Itadaki♥Love」公演初日'), category: perform, date: '2026-05-08', channel: 'JKT48' },
  { id: 'pIxXbAif6C0', title: '12 Seconds: Behind the Scenes', category: l('Di balik layar', 'Behind the scenes', '舞台裏'), date: '2026-04-26', channel: 'JKT48' },
  { id: 'YRN27jDMnfw', title: l('Fiony di Pemilihan Member Single ke-26', 'Fiony in the 26th single member election', '26thシングル選抜総選挙 フィオニー'), category: election, date: '2024-08-30', channel: 'JKT48' },
  { id: 'MXArqJJqTBQ', title: 'JKT48 Flying High: Fiony Alveria', category: l('Teaser', 'Teaser', 'ティザー'), date: '2022-06-07', channel: 'JKT48' },
  { id: 'kfz9Irzd-_w', title: l('[ASMR] Keripik Mana yang Suaranya Paling Merdu?!', '[ASMR] Which chips sound the best?!', '【ASMR】いちばんいい音がするチップスはどれ？！'), category: l('Hiburan', 'Fun', 'バラエティ'), date: '2021-09-07', channel: 'JKT48 TV' },
  { id: 't6jJyPvbDDY', title: l('[Rumah Uma] Fiony Alveria Berawal dari Coba-coba', '[Uma’s House] Fiony Alveria: It Started with Just Trying It Out', '【Rumah Uma】フィオニー：きっかけは軽い気持ちの挑戦'), category: l('Wawancara', 'Interview', 'インタビュー'), date: '2020-05-10', channel: 'JKT48' },
  { id: '_E6RKrEX2bI', title: l('Fiony di Pemilihan Single Original JKT48', 'Fiony in the JKT48 original single election', 'JKT48オリジナルシングル選抜総選挙 フィオニー'), category: election, date: '2019-09-14', channel: 'JKT48' },
  { id: 'SjNYQIw1TOA', title: l('Profil Generasi 8: Fiony Alveria', '8th Generation Profile: Fiony Alveria', '8期生プロフィール：フィオニー'), category: l('Perkenalan', 'Introduction', '自己紹介'), date: '2019-09-06', channel: 'JKT48' },
];
