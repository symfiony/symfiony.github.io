// status: verified = cocok dengan sumber resmi, secondary = hanya ada di media atau wiki, belum dikonfirmasi sumber resmi
export type Status = 'verified' | 'secondary';
export interface Fact { label: string; value: string; status: Status; src: string[]; note?: string }

export const profile = {
  name: 'Fiony Alveria Tantri',
  stageName: 'Fiony',
  group: 'JKT48',
  generation: 8,
  team: 'Team Love',
  position: 'Kapten Team Love',
  positionSince: '2026-12-19',
  birthday: '2002-02-04',
  catchphrase: 'Seperti simfoni yang menenangkan hati. Halo, aku Fiony!',
  pinnedQuote: { text: 'Terlihat pendiam, namun tunggu sampai kalian mengenalku, Hallooo aku Fiony!', src: ['x-pinned'] },
  lastVerified: '2026-12-22',
};

export const facts: Fact[] = [
  { label: 'Nama lengkap', value: 'Fiony Alveria Tantri', status: 'verified', src: ['x-pinned', 'jkt48-profile'] },
  { label: 'Nama panggung', value: 'Fiony JKT48', status: 'verified', src: ['jkt48-profile'] },
  { label: 'Tanggal lahir', value: '4 Februari 2002', status: 'verified', src: ['jkt48-profile', 'jawapos-profil'] },
  { label: 'Tinggi badan', value: '164 cm', status: 'verified', src: ['jkt48-profile'] },
  { label: 'Golongan darah', value: 'O', status: 'verified', src: ['jkt48-profile'] },
  { label: 'Horoskop', value: 'Aquarius', status: 'verified', src: ['jkt48-profile'] },
  { label: 'Generasi', value: 'Generasi 8 (2019)', status: 'verified', src: ['jawapos-profil', 'idn-kapten'] },
  // Tempat lahir sengaja tidak ditampilkan: sumber berbeda (Jakarta atau Tangerang) dan kosong di data resmi JKT48.
];

// Biografi. Tiap paragraf membawa sumbernya sendiri.
export const biography: { text: string; src: string[] }[] = [
  { text: 'Fiony Alveria Tantri adalah member JKT48 dari generasi 8. Ia diperkenalkan pada 27 April 2019 sebagai siswi JKT48 Academy, naik ke Class A dua bulan kemudian, lalu masuk Team T sebagai member inti pada 2 Juni 2020.', src: ['kumparan', 'jawapos-profil'] },
  { text: 'Setelah tim lama dibubarkan pada Maret 2021, Fiony melewati era New Era dengan ikut serta di lima single, dari “Cara Ceroboh untuk Mencinta” sampai “#KuSangatSuka”. Di Pemilihan Member Single ke-26, para penggemar membawanya ke peringkat 4 dengan 103.818 suara.', src: ['jawapos-profil', 'ssk-2024'] },
  { text: 'Tahun 2026 membuka babak baru. Fiony untuk pertama kalinya menjadi center single JKT48 lewat “Andai ’Ku Bukan Idola”, bergabung dengan Team Love, dan berbagi posisi center dengan Michie di “12 Seconds”. Pada 19 Desember 2026, di konser ulang tahun ke-15 JKT48 di Surabaya, namanya diumumkan sebagai kapten Team Love.', src: ['jawapos-andai', 'idn-12s', 'jawapos-kapten'] },
];
