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

Buka tab Actions, pilih **Deploy ke GitHub Pages**, lalu **Run workflow** dari `master`. Deploy ini langsung menggantikan situs lama.

Workflow hanya berjalan kalau dijalankan manual, jadi push biasa tidak mengubah situs yang tayang.

Jangan hapus repositori, GitHub Pages, atau DNS domain, karena situs baru memakai ketiganya.

## 5. Setelah tayang

- Buka situs dan coba satu video, satu postingan Instagram, satu postingan X, dan pemutar Spotify.
- Kalau tampilan lama masih muncul, bersihkan cache Cloudflare (Caching > Purge Everything).
- Daftarkan `https://symfiony.vanevaan.my.id/sitemap.xml` di Google Search Console.

## Mengembalikan versi lama

Di Settings > Pages, ganti Source ke **Deploy from a branch** dan pilih `cadangan-situs-lama`.
