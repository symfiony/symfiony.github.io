// Foto lama Symfiony disimpan di public/img. `rights` wajib diisi: pastikan ada izin sebelum menambah foto baru.
export interface Photo { file: string; w: number; h: number; alt: string; caption: string; rights: string; shape?: 'tall' | 'wide' }
const archive = 'Dari versi lama Symfiony. Hak cipta milik pemilik foto.';
export const photos: Photo[] = [
  { file: 'bio-fiony.jpg', w: 900, h: 1200, alt: 'Fiony berkemeja putih dan rok kotak-kotak duduk di depan dinding merah muda dengan jendela bundar', caption: 'Di depan jendela bundar', rights: archive, shape: 'tall' },
  { file: 'hero-slider1.jpg', w: 1452, h: 1042, alt: 'Fiony tersenyum mengenakan sweter kuning di depan dinding berpola titik hitam', caption: 'Sweter kuning', rights: archive, shape: 'wide' },
  { file: 'fiony-ava.png', w: 1536, h: 1536, alt: 'Potret dekat Fiony mengenakan baret kotak-kotak merah', caption: 'Baret merah', rights: archive },
  { file: 'hero-slider2.jpg', w: 1616, h: 1080, alt: 'Fiony bersweter kuning menopang dagu dengan kedua tangan dan menatap kamera', caption: 'Bertopang dagu', rights: archive },
  { file: 'hero-slider3.jpg', w: 1616, h: 1080, alt: 'Fiony bersweter kuning menopang dagu sambil melirik ke samping', caption: 'Melirik ke samping', rights: archive },
  { file: 'hero-slider4.jpg', w: 1616, h: 1080, alt: 'Fiony bersweter kuning mengerucutkan bibir ke arah kamera', caption: 'Wajah jail', rights: archive },
];
// Postingan resmi ditampilkan lewat embed, fotonya tidak disimpan di situs ini.
export interface Post { platform: 'instagram' | 'x'; id: string; date: string; label: string }
export const posts: Post[] = [
  { platform: 'instagram', id: 'DUV6Miek_np', date: '2026-02-04', label: "Hari rilis Andai ’Ku Bukan Idola" },
  { platform: 'instagram', id: 'De6Ba0ioCG1', date: '2026-10-24', label: 'Hari rilis Ayo Senyumlah' },
  { platform: 'instagram', id: 'DgAhGOaIx4l', date: '2026-11-21', label: 'Terima kasih, Lombok' },
  { platform: 'instagram', id: 'Df9gePaIO_l', date: '2026-11-20', label: 'Sapaan singkat' },
  { platform: 'x', id: '2134676047639789806', date: '2026-12-20', label: 'Setelah meet and greet Surabaya' },
  { platform: 'x', id: '1151838394000916480', date: '2019-07-18', label: 'Perkenalan pertama di X' },
];
