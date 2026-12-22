# Menayangkan pembaruan Symfiony

Situs tayang dari GitHub Pages (Source: **GitHub Actions**) di belakang Cloudflare. Versi lama tersimpan di branch `cadangan-situs-lama`.

## Dari file bundle

Simpan `symfiony-update.bundle` di folder Downloads, lalu jalankan di PowerShell:

```powershell
cd $HOME\Documents\symfiony-baru
git switch master
git pull
git pull --no-rebase --no-edit "$HOME\Downloads\symfiony-update.bundle" pembaruan
git push
```

## Menayangkan

1. Buka tab Actions, pilih **Perbarui dan tayangkan**, lalu **Run workflow** dari `master`.
2. Tunggu sampai semua langkah hijau.
3. Buka situs dan tekan Ctrl + F5. Kalau versi lama masih muncul, bersihkan cache Cloudflare (Caching > Purge Everything).

Situs hanya berubah kalau workflow dijalankan. Kalau build gagal, versi yang sedang tayang tidak berubah.

## Mengembalikan versi sebelumnya

- **Pembaruan terakhir:** jalankan `git revert` pada commit yang bermasalah, push, lalu jalankan workflow lagi.
- **Situs lama sebelum 2026:** di Settings > Pages, ganti Source ke **Deploy from a branch**, lalu pilih `cadangan-situs-lama`.

Jangan hapus repositori, GitHub Pages, atau DNS domain, karena situs memakai ketiganya.
