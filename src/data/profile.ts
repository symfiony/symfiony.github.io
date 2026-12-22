import { l, type Text } from '../i18n/lang';
// status: verified = cocok dengan sumber resmi, secondary = hanya ada di media atau wiki, belum dikonfirmasi sumber resmi
export type Status = 'verified' | 'secondary';
export interface Fact { label: Text; value: Text; status: Status; src: string[]; note?: Text }

export const profile = {
  name: 'Fiony Alveria Tantri',
  stageName: 'Fiony',
  group: 'JKT48',
  generation: 8,
  team: 'Team Love',
  position: l('Kapten Team Love', 'Captain of Team Love', 'Team Love キャプテン'),
  positionSince: '2026-12-19',
  birthday: '2002-02-04',
  pinnedQuote: { text: l('Terlihat pendiam, namun tunggu sampai kalian mengenalku, Hallooo aku Fiony!', 'I may look quiet, but wait until you get to know me. Hellooo, I’m Fiony!', 'おとなしそうに見えるけど、私のことを知ったら変わるかも。ハロー、フィオニーです！'), src: ['x-pinned'] },
  lastVerified: '2026-12-22',
};

export const facts: Fact[] = [
  { label: l('Nama lengkap', 'Full name', '本名'), value: 'Fiony Alveria Tantri', status: 'verified', src: ['x-pinned', 'jkt48-profile'] },
  { label: l('Nama panggung', 'Stage name', '活動名'), value: l('Fiony JKT48', 'Fiony JKT48', 'フィオニー（Fiony JKT48）'), status: 'verified', src: ['jkt48-profile', 'x-pinned'] },
  { label: l('Tanggal lahir', 'Birthday', '生年月日'), value: l('4 Februari 2002', '4 February 2002', '2002年2月4日'), status: 'verified', src: ['jkt48-profile', 'jawapos-profil'] },
  // Tempat lahir sengaja tidak ditampilkan: sumber berbeda (Jakarta atau Tangerang) dan kosong di data resmi JKT48.
  { label: l('Tinggi badan', 'Height', '身長'), value: '164 cm', status: 'verified', src: ['jkt48-profile'] },
  { label: l('Golongan darah', 'Blood type', '血液型'), value: l('O', 'O', 'O型'), status: 'verified', src: ['jkt48-profile'] },
  { label: l('Horoskop', 'Star sign', '星座'), value: l('Aquarius', 'Aquarius', 'みずがめ座'), status: 'verified', src: ['jkt48-profile'] },
  { label: l('Generasi', 'Generation', '期'), value: l('Generasi 8 (2019)', '8th generation (2019)', '8期生（2019年）'), status: 'verified', src: ['jawapos-profil', 'idn-kapten'] },
];

// Biografi. Tiap paragraf membawa sumbernya sendiri.
export const biography: { text: Text; src: string[] }[] = [
  { text: l(
    'Fiony Alveria Tantri adalah member JKT48 dari generasi 8. Ia diperkenalkan pada 27 April 2019 sebagai siswi JKT48 Academy, naik ke Class A dua bulan kemudian, lalu masuk Team T sebagai member inti pada 2 Juni 2020.',
    'Fiony Alveria Tantri is an 8th generation member of JKT48. She was introduced on 27 April 2019 as a JKT48 Academy student, moved up to Class A two months later, and joined Team T as a core member on 2 June 2020.',
    'フィオニー（Fiony Alveria Tantri）はJKT48の8期生です。2019年4月27日にJKT48アカデミー生としてお披露目され、2か月後にClass Aへ昇格。2020年6月2日にはTeam Tの正規メンバーになりました。'), src: ['kumparan', 'jawapos-profil'] },
  { text: l(
    'Setelah tim lama dibubarkan pada Maret 2021, Fiony melewati era New Era dengan ikut serta di lima single, dari “Cara Ceroboh untuk Mencinta” sampai “#KuSangatSuka”. Di Pemilihan Member Single ke-26, para penggemar membawanya ke peringkat 4 dengan 103.818 suara.',
    'After the old teams were dissolved in March 2021, Fiony took part in five singles during the New Era, from “Cara Ceroboh untuk Mencinta” to “#KuSangatSuka”. In the member election for the 26th single, fans voted her to 4th place with 103,818 votes.',
    '2021年3月に旧チームが解散した後のNew Era期には、「Cara Ceroboh untuk Mencinta」から「#KuSangatSuka」まで5枚のシングルに参加。26thシングルの選抜総選挙では、ファンの応援で103,818票を集め、4位に入りました。'), src: ['jawapos-profil', 'ssk-2024'] },
  { text: l(
    'Tahun 2026 membuka babak baru. Fiony untuk pertama kalinya menjadi center single JKT48 lewat “Andai ’Ku Bukan Idola”, bergabung dengan Team Love, dan berbagi posisi center dengan Michie di “12 Seconds”. Pada 19 Desember 2026, di konser ulang tahun ke-15 JKT48 di Surabaya, namanya diumumkan sebagai kapten Team Love.',
    'A new chapter opened in 2026. Fiony was center of a JKT48 single for the first time with “Andai ’Ku Bukan Idola”, joined Team Love, and shared the center position with Michie on “12 Seconds”. On 19 December 2026, at JKT48’s 15th anniversary concert in Surabaya, she was named captain of Team Love.',
    '2026年は新しい章の始まりでした。「Andai ’Ku Bukan Idola」で初めてJKT48のシングルのセンターを務め、Team Loveに加入。「12 Seconds」ではMichieとWセンターを担当しました。同年12月19日、スラバヤで開かれたJKT48の15周年コンサートで、Team Loveのキャプテン就任が発表されました。'), src: ['jawapos-andai', 'idn-12s', 'jawapos-kapten'] },
];
