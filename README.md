# Symfiony

Situs penggemar untuk Fiony Alveria Tantri (Fiony JKT48).

Dibuat dengan Astro dan TypeScript. Hasil akhirnya file statis, jadi tetap bisa memakai GitHub Pages.

## Menjalankan

Butuh Node.js 22.12 atau lebih baru.

```sh
npm install
npm run dev       # server pengembangan
npm run build     # hasil untuk situs yang tayang, di folder dist
npm run offline   # build + folder pratinjau yang bisa dibuka tanpa server
```

`npm run build` menjalankan empat langkah: memeriksa isi data, menyiapkan foto, menyiapkan font Jepang, lalu membuat halaman.

## Memperbarui isi

Semua isi ada di `src/data`. Komponen tampilan tidak perlu disentuh.

| Yang ingin diubah | File |
|---|---|
| Biodata, tim, peran, biografi | `profile.ts` |
| Momen karier | `timeline.ts` |
| Lagu, panggung, Spotify | `songs.ts` |
| Video | `videos.ts` |
| Kabar dan pengumuman JKT48 | `news.ts` |
| Alamat dan akses teater | `events.ts` |
| Foto dan postingan | `gallery.ts` |
| Akun dan tautan | `links.ts` |
| Judul situs, deskripsi, tanggal pembaruan | `site.ts` |
| Daftar sumber | `sources.ts` |
| Teks menu, judul bagian, dan tombol | `src/i18n/ui.ts` |

Cara menambah satu momen karier:

1. Daftarkan sumbernya di `sources.ts` dengan `id` baru dan tanggal pemeriksaan.
2. Tambahkan objek di `milestones` pada `timeline.ts`, lalu isi `src` dengan `id` tadi.
3. Ubah `lastUpdated` di `site.ts`.
4. Jalankan `npm run check`. Fakta tanpa sumber, tanggal salah, atau ID video salah akan menghentikan build.

Kalau tim atau peran Fiony berubah, ubah `profile.ts`, lalu `hero.role` di `src/i18n/ui.ts`, `site.ts`, dan gambar `public/og-id.png`, `og-en.png`, serta `og-ja.png`.

Status fakta di `profile.ts`: `verified` untuk data dari JKT48, akun Fiony, atau media; `secondary` untuk data yang belum dikonfirmasi. Fakta berstatus `verified` tidak boleh hanya bersumber dari wiki.

## Pembaruan berkala

Situs diperbarui manual, sekitar satu atau dua kali setahun. Setelah perubahan masuk ke `master`, tayangkan lewat tab Actions > **Perbarui dan tayangkan** > **Run workflow**.

Jadwal teater tidak disalin ke situs ini. Pengunjung diarahkan ke jadwal resmi JKT48. Berita juga tidak diambil otomatis, karena jkt48.com menolak akses dari server GitHub.

## Bahasa

| Bahasa | Alamat |
|---|---|
| Indonesia | `/` |
| Inggris | `/en/` |
| Jepang | `/ja/` |

Setiap teks ditulis sekaligus dalam tiga bahasa:

```ts
title: l('Kabar terbaru', 'Latest news', '最新ニュース')
```

Teks yang sama di semua bahasa, seperti judul lagu, cukup ditulis sebagai string biasa. Tanggal diformat otomatis. `npm run check` menghentikan build kalau ada terjemahan yang kosong.

## Foto

Simpan foto di `public/img` dan daftarkan di `gallery.ts` bersama teks alternatif dan keterangan hak ciptanya. Enam foto lama sudah tersimpan di proyek ini, jadi situs tidak bergantung pada versi lamanya. Build membuat versi WebP di `public/img/w` dan berhenti kalau ada foto yang hilang.

Gambar kecil video tetap dimuat dari YouTube.

Pastikan ada izin sebelum menambah foto baru. Untuk foto dari akun Fiony atau JKT48, tambahkan postingannya ke `posts` supaya tampil lewat embed resmi.

## Dokumen lain

- `docs/DEPLOY.md`: cara menayangkan dan mengembalikan versi lama
- `docs/LAPORAN-PENGUJIAN.md`: hasil pengujian
