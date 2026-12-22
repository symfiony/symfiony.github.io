import { l, type Text } from '../i18n/lang';
// Foto lama Symfiony disimpan di public/img. `rights` wajib diisi: pastikan ada izin sebelum menambah foto baru.
export interface Photo { file: string; w: number; h: number; alt: Text; caption: Text; rights: Text; shape?: 'tall' | 'wide' }
const archive = l('Dari versi lama Symfiony. Hak cipta milik pemilik foto.', 'From the previous Symfiony site. Copyright belongs to the photo’s owner.', '以前のSymfionyより。著作権は写真の権利者に帰属します。');
export const photos: Photo[] = [
  { file: 'bio-fiony.jpg', w: 900, h: 1200, alt: l('Fiony berkemeja putih dan rok kotak-kotak duduk di depan dinding merah muda dengan jendela bundar', 'Fiony in a white shirt and plaid skirt, sitting in front of a pink wall with a round window', '白いシャツとチェックのスカートで、丸窓のあるピンクの壁の前に座るフィオニー'), caption: l('Di depan jendela bundar', 'By the round window', '丸窓の前で'), rights: archive, shape: 'tall' },
  { file: 'hero-slider1.jpg', w: 1452, h: 1042, alt: l('Fiony tersenyum mengenakan sweter kuning di depan dinding berpola titik hitam', 'Fiony smiling in a yellow sweater in front of a wall with black dots', '黒い水玉模様の壁の前で微笑む、黄色いセーター姿のフィオニー'), caption: l('Sweter kuning', 'Yellow sweater', '黄色いセーター'), rights: archive, shape: 'wide' },
  { file: 'fiony-ava.png', w: 1536, h: 1536, alt: l('Potret dekat Fiony mengenakan baret kotak-kotak merah', 'Close-up of Fiony wearing a red plaid beret', '赤いチェックのベレー帽をかぶったフィオニーのアップ'), caption: l('Baret merah', 'Red beret', '赤いベレー帽'), rights: archive },
  { file: 'hero-slider2.jpg', w: 1616, h: 1080, alt: l('Fiony bersweter kuning menopang dagu dengan kedua tangan dan menatap kamera', 'Fiony in a yellow sweater, chin in both hands, looking at the camera', '黄色いセーターで両手で頬杖をつき、カメラを見つめるフィオニー'), caption: l('Bertopang dagu', 'Chin in hands', '頬杖'), rights: archive },
  { file: 'hero-slider3.jpg', w: 1616, h: 1080, alt: l('Fiony bersweter kuning menopang dagu sambil melirik ke samping', 'Fiony in a yellow sweater, chin in hands, glancing to the side', '黄色いセーターで頬杖をつき、横に目を向けるフィオニー'), caption: l('Melirik ke samping', 'A sideways glance', '横目でちらり'), rights: archive },
  { file: 'hero-slider4.jpg', w: 1616, h: 1080, alt: l('Fiony bersweter kuning mengerucutkan bibir ke arah kamera', 'Fiony in a yellow sweater, pouting at the camera', '黄色いセーターで、カメラに向かって唇をとがらせるフィオニー'), caption: l('Wajah jail', 'A playful face', 'おちゃめな表情'), rights: archive },
];
// Postingan resmi ditampilkan lewat embed, fotonya tidak disimpan di situs ini.
export interface Post { platform: 'instagram' | 'x'; id: string; date: string; label: Text }
export const posts: Post[] = [
  { platform: 'instagram', id: 'DUV6Miek_np', date: '2026-02-04', label: l('Hari rilis Andai ’Ku Bukan Idola', 'Andai ’Ku Bukan Idola release day', '「Andai ’Ku Bukan Idola」公開日') },
  { platform: 'instagram', id: 'De6Ba0ioCG1', date: '2026-10-24', label: l('Hari rilis Ayo Senyumlah', 'Ayo Senyumlah release day', '「Ayo Senyumlah」公開日') },
  { platform: 'instagram', id: 'DgAhGOaIx4l', date: '2026-11-21', label: l('Terima kasih, Lombok', 'Thank you, Lombok', 'ありがとう、ロンボク') },
  { platform: 'instagram', id: 'Df9gePaIO_l', date: '2026-11-20', label: l('Sapaan singkat', 'A quick hello', 'ひとことご挨拶') },
  { platform: 'x', id: '2134676047639789806', date: '2026-12-20', label: l('Setelah meet and greet Surabaya', 'After the Surabaya meet and greet', 'スラバヤでのミート＆グリートを終えて') },
  { platform: 'x', id: '1151838394000916480', date: '2019-07-18', label: l('Perkenalan pertama di X', 'Her first introduction on X', 'Xでの最初の自己紹介') },
];
