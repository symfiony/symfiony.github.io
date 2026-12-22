# Laporan pengujian

Tanggal: 22 Desember 2026. Alat: Google Chrome lewat Playwright, axe-core, dan server lokal.

## Lulus

| Area | Yang diuji |
|---|---|
| Build | Pemeriksaan isi: 40 sumber, 17 momen, 14 lagu, 9 video. TypeScript tanpa kesalahan |
| Aksesibilitas | axe-core (WCAG 2.2 A dan AA) tanpa pelanggaran di dua halaman, mode terang dan gelap, desktop dan ponsel |
| Tata letak | Tidak ada geser horizontal di 11 lebar layar, 320 sampai 1920 px |
| Navigasi | 48 tautan internal, menu ponsel, tautan langsung ke bagian, halaman 404 |
| Interaksi | Dialog video, Instagram, dan X; pemutar Spotify; saringan era dan lagu; lightbox dengan keyboard; paranada; mode gelap yang diingat |
| Foto | Enam foto asli tampil di desktop, tablet, dan ponsel, juga di lightbox, dengan semua akses internet diblokir |
| Ketahanan | Foto gagal dimuat, semua jadwal sudah lewat, JavaScript mati, dibuka langsung dari disk |
| Area ketuk | Tombol utama di ponsel minimal 44 px |
| Kestabilan | CLS di bawah 0,05 di server lokal |

Berat file milik situs saat pertama dibuka, termasuk foto utama: sekitar 250 KB di layar biasa dan 330 KB di ponsel beresolusi tinggi. Situs lama memuat sekitar 6,3 MB. Tidak ada iframe yang dimuat sebelum pengunjung menekan tombol.

## Diperbaiki selama pengujian

- Menu memuat ulang halaman dan berhenti di posisi yang salah.
- Tautan langsung ke satu bagian bergeser setelah font dimuat.
- Garis paranada terpotong di layar lebar.

## Belum bisa diuji

- **Embed di dalam situs.** Alamat embed yang dibuka sudah benar. Embed X dicek satu per satu di browser, video MV utama dikonfirmasi lewat oEmbed YouTube, dan halaman embed Instagram bisa diambil. Pemutarannya di dalam situs perlu dicoba setelah tayang.
- **TikTok.** Halamannya tidak terbuka saat pengujian. Nama akunnya cocok dengan data resmi JKT48 dan bio X Fiony.
- **Core Web Vitals** dari pengunjung asli, Safari, dan Firefox.

`npm audit` melaporkan peringatan tingkat sedang pada `css-what`, bawaan Astro. Paket itu hanya dipakai saat build dan tidak ikut ke situs.
