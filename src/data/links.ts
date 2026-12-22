import { l, type Text } from '../i18n/lang';
export type Icon = 'x' | 'instagram' | 'tiktok' | 'youtube' | 'spotify' | 'showroom' | 'web' | 'ticket';
export interface Link { label: Text; handle: Text; url: string; icon: Icon; text?: Text }
export const fionyLinks: Link[] = [
  { label: 'X', handle: '@A_FionyJKT48', url: 'https://x.com/A_FionyJKT48', icon: 'x', text: l('Kabar harian dan sapaan pagi', 'Daily updates and morning hellos', '日々の近況や朝の挨拶') },
  { label: 'Instagram', handle: '@jkt48.fiony', url: 'https://www.instagram.com/jkt48.fiony/', icon: 'instagram', text: l('Foto dan reels', 'Photos and reels', '写真とリール') },
  { label: 'TikTok', handle: '@fionyjkt48', url: 'https://www.tiktok.com/@fionyjkt48', icon: 'tiktok', text: l('Video pendek dan dance', 'Short videos and dance', 'ショート動画とダンス') },
  { label: 'SHOWROOM', handle: 'JKT48_Fiony', url: 'https://www.showroom-live.com/r/JKT48_Fiony', icon: 'showroom', text: l('Ruang siaran langsung resmi', 'Official live streaming room', '公式配信ルーム') },
];
export const resources: { group: Text; links: Link[] }[] = [
  { group: l('JKT48 resmi', 'Official JKT48', 'JKT48公式'), links: [
    { label: l('Situs JKT48', 'JKT48 website', 'JKT48公式サイト'), handle: 'jkt48.com', url: 'https://jkt48.com/', icon: 'web' },
    { label: l('Profil Fiony', 'Fiony’s profile', 'フィオニーのプロフィール'), handle: 'jkt48.com', url: 'https://jkt48.com/member/detail?member=fiony-alveria-91&type=LOVE', icon: 'web' },
    { label: l('X JKT48', 'JKT48 on X', 'JKT48のX'), handle: '@officialJKT48', url: 'https://x.com/officialJKT48', icon: 'x' },
    { label: l('Instagram JKT48', 'JKT48 on Instagram', 'JKT48のInstagram'), handle: '@jkt48', url: 'https://www.instagram.com/jkt48/', icon: 'instagram' },
  ] },
  { group: l('Tonton dan dengar', 'Watch and listen', '見る・聴く'), links: [
    { label: l('YouTube JKT48', 'JKT48 on YouTube', 'JKT48のYouTube'), handle: '@JKT48', url: 'https://www.youtube.com/@JKT48', icon: 'youtube' },
    { label: l('Spotify JKT48', 'JKT48 on Spotify', 'JKT48のSpotify'), handle: l('Halaman artis', 'Artist page', 'アーティストページ'), url: 'https://open.spotify.com/artist/2l8I5pWUnfF7bMK1z6EJRk', icon: 'spotify' },
    { label: l('Playlist Fiony', 'Fiony’s playlist', 'フィオニーのプレイリスト'), handle: 'Songs to Heal a Bad Day', url: 'https://open.spotify.com/playlist/4U2zlAqhmSzNbZc454rUX4', icon: 'spotify' },
  ] },
  { group: l('Teater dan tiket', 'Theater and tickets', '劇場・チケット'), links: [
    { label: l('Jadwal', 'Schedule', 'スケジュール'), handle: 'jkt48.com/schedule', url: 'https://jkt48.com/schedule', icon: 'ticket' },
    { label: l('Cara beli tiket', 'How to buy tickets', 'チケット購入方法'), handle: 'jkt48.com/how-to-purchase', url: 'https://jkt48.com/how-to-purchase', icon: 'ticket' },
    { label: l('Berita resmi', 'Official news', '公式ニュース'), handle: 'jkt48.com/news', url: 'https://jkt48.com/news', icon: 'web' },
  ] },
];
