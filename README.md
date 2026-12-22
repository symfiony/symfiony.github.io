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
| Kabar pilihan | `news.ts` |
| Alamat dan akses teater | `events.ts` |
| Kabar dan jadwal otomatis | `auto/` (jangan diubah manual) |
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

## Pembaruan otomatis

Workflow `.github/workflows/deploy.yml` berjalan empat kali sehari, mengambil data terbaru, lalu menayangkan ulang situs kalau ada perubahan.

| Bagian | Sumber | Yang ditampilkan |
|---|---|---|
| Jadwal teater | jkt48.com | Enam pertunjukan berikutnya. Bunga muncul kalau Fiony ada di lineup resmi |
| Kabar terbaru | Berita jkt48.com | Pengumuman yang menyebut Fiony, atau Team Love di judulnya |
| Kabar terbaru | Feed YouTube JKT48 | Video yang menyebut Fiony, atau Team Love di judulnya |
| Pengumuman JKT48 lainnya | Berita jkt48.com | Empat pengumuman umum terbaru, tanpa info penjualan |

- Menjalankan sendiri: `npm run update`, lalu commit `src/data/auto`.
- Kabar yang ditulis di `news.ts` tetap tampil. Kalau sumbernya sama dengan kabar otomatis, versi di `news.ts` yang dipakai, jadi kabar penting bisa dilengkapi terjemahan.
- Judul otomatis tampil dalam bahasa aslinya.
- Kalau sumber tidak bisa diambil, data terakhir tetap tampil dan run di tab Actions ditandai gagal.
- Biodata, perjalanan, lagu, dan galeri tetap diperbarui manual.

Data JKT48 diambil dari alamat yang dipakai situs mereka sendiri, bukan API yang didokumentasikan untuk umum. Alamatnya bisa berubah sewaktu-waktu. Kalau JKT48 meminta berhenti, nonaktifkan workflow ini.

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
