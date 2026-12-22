export type Icon = 'x' | 'instagram' | 'tiktok' | 'youtube' | 'spotify' | 'showroom' | 'web' | 'ticket';
export interface Link { label: string; handle: string; url: string; icon: Icon; text?: string }
export const fionyLinks: Link[] = [
  { label: 'X', handle: '@A_FionyJKT48', url: 'https://x.com/A_FionyJKT48', icon: 'x', text: 'Kabar harian dan sapaan pagi' },
  { label: 'Instagram', handle: '@jkt48.fiony', url: 'https://www.instagram.com/jkt48.fiony/', icon: 'instagram', text: 'Foto dan reels' },
  { label: 'TikTok', handle: '@fionyjkt48', url: 'https://www.tiktok.com/@fionyjkt48', icon: 'tiktok', text: 'Video pendek dan dance' },
  { label: 'SHOWROOM', handle: 'JKT48_Fiony', url: 'https://www.showroom-live.com/r/JKT48_Fiony', icon: 'showroom', text: 'Ruang siaran langsung resmi' },
];
export const resources: { group: string; links: Link[] }[] = [
  { group: 'JKT48 resmi', links: [
    { label: 'Situs JKT48', handle: 'jkt48.com', url: 'https://jkt48.com/', icon: 'web' },
    { label: 'Profil Fiony', handle: 'jkt48.com', url: 'https://jkt48.com/member/detail?member=fiony-alveria-91&type=LOVE', icon: 'web' },
    { label: 'X JKT48', handle: '@officialJKT48', url: 'https://x.com/officialJKT48', icon: 'x' },
    { label: 'Instagram JKT48', handle: '@jkt48', url: 'https://www.instagram.com/jkt48/', icon: 'instagram' },
  ] },
  { group: 'Tonton dan dengar', links: [
    { label: 'YouTube JKT48', handle: '@JKT48', url: 'https://www.youtube.com/@JKT48', icon: 'youtube' },
    { label: 'Spotify JKT48', handle: 'Halaman artis', url: 'https://open.spotify.com/artist/2l8I5pWUnfF7bMK1z6EJRk', icon: 'spotify' },
    { label: 'Playlist Fiony', handle: 'Songs to Heal a Bad Day', url: 'https://open.spotify.com/playlist/4U2zlAqhmSzNbZc454rUX4', icon: 'spotify' },
  ] },
  { group: 'Teater dan tiket', links: [
    { label: 'Jadwal', handle: 'jkt48.com/schedule', url: 'https://jkt48.com/schedule', icon: 'ticket' },
    { label: 'Cara beli tiket', handle: 'jkt48.com/how-to-purchase', url: 'https://jkt48.com/how-to-purchase', icon: 'ticket' },
    { label: 'Berita resmi', handle: 'jkt48.com/news', url: 'https://jkt48.com/news', icon: 'web' },
  ] },
];
