# Menayangkan Symfiony

Situs lama tayang dari GitHub Pages di belakang Cloudflare. Langkah ini mempertahankan keduanya.

**Kerjakan berurutan.** Kalau Pages masih memakai mode "Deploy from a branch", menaruh kode sumber baru di branch itu akan langsung menggantikan situs dengan file yang belum di-build.

Branch utama repositori ini bernama `master`.

## 1. Impor branch baru

Simpan `symfiony-renewal.bundle` di dalam folder repositori `symfiony.github.io`, lalu:

```sh
git switch master
git pull
git branch cadangan-situs-lama
git fetch symfiony-renewal.bundle renewal:renewal
git push origin cadangan-situs-lama renewal
```

Situs yang tayang belum berubah. `cadangan-situs-lama` menyimpan versi lama lengkap dengan fotonya.

## 2. Periksa

```sh
git switch renewal
npm install
npm run offline
```

Pesannya harus `foto siap: 6/6`. Buka `pratinjau/index.html`.

## 3. Ubah sumber GitHub Pages

Di GitHub, buka Settings > Pages, lalu ganti Source menjadi **GitHub Actions**. Situs lama tetap tayang sampai ada deploy baru. Pastikan custom domain masih `symfiony.vanevaan.my.id`.

## 4. Tayangkan

```sh
git switch master
git merge renewal
git push origin master
```

Buka tab Actions, pilih **Perbarui dan tayangkan**, lalu **Run workflow** dari `master`. Deploy ini langsung menggantikan situs lama.

Setelah kode ini ada di `master`, workflow juga berjalan sendiri empat kali sehari dan menayangkan situs kalau ada data baru. Perubahan lain yang ada di `master` ikut tayang saat itu.

Setelah run pertama, buka ringkasannya. Ketiga sumber harus berstatus "diperbarui" atau "tidak ada perubahan":

- **HTTP 403 pada jkt48.com:** server JKT48 menolak akses dari GitHub. Situs tetap berjalan dengan data terakhir. Jangan mencoba melewati blokirnya. Jalankan `npm run update` dari komputer sendiri, lalu commit dan push `src/data/auto`.
- **Gagal di langkah "Simpan data terbaru":** buka Settings > Actions > General > Workflow permissions, lalu pilih **Read and write permissions**.

Untuk menghentikan pembaruan otomatis, buka workflow di tab Actions, klik menu titik tiga, lalu **Disable workflow**.

Jangan hapus repositori, GitHub Pages, atau DNS domain, karena situs baru memakai ketiganya.

## 5. Setelah tayang

- Buka situs dan coba satu video, satu postingan Instagram, satu postingan X, dan pemutar Spotify.
- Kalau tampilan lama masih muncul, bersihkan cache Cloudflare (Caching > Purge Everything).
- Daftarkan `https://symfiony.vanevaan.my.id/sitemap.xml` di Google Search Console.

## Mengembalikan versi lama

Di Settings > Pages, ganti Source ke **Deploy from a branch** dan pilih `cadangan-situs-lama`.
