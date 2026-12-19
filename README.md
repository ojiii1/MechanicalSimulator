# PV Rooftop Mechanical Simulator V3.2.3

Aplikasi web statis mandiri (**PV Rooftop Mechanical Simulator V3.2.3**) untuk konfigurasi, inspeksi mekanis, perbandingan sistem mounting, gambar teknik A3, dan simulasi lintasan matahari — dilengkapi proteksi password sisi server via Vercel Routing Middleware.

## Struktur Proyek

- `index.html` — Aplikasi web utama (HTML, CSS, dan JavaScript lengkap dalam satu file).
- `proxy.js` — Vercel Routing Middleware untuk halaman login dan proteksi password sisi server.
- `vercel.json` — Konfigurasi Vercel statis (`cleanUrls: true` dan `proxy.entrypoint: "proxy.js"`).
- `README.md` — Panduan singkat deployment dan konfigurasi password di Vercel.

## Cara Deploy ke Vercel

### Opsi 1: Vercel Dashboard + GitHub (Direkomendasikan)

1. Upload atau push keempat file proyek ini (`index.html`, `proxy.js`, `vercel.json`, `README.md`) ke repository GitHub Anda.
2. Buka [https://vercel.com/new](https://vercel.com/new) dan login ke akun Vercel Anda.
3. Pilih **Import** pada repository GitHub tersebut.
4. Pastikan pengaturan proyek:
   - **Framework Preset:** `Other`
   - **Build Command:** *(kosongkan)*
   - **Output Directory:** `.`
5. Pada bagian **Environment Variables**, tambahkan:
   - **Key:** `SITE_PASSWORD`
   - **Value:** *(password pilihan Anda)*
6. Klik **Deploy** dan tunggu hingga URL publik Vercel aktif.

### Mengatur / Mengganti Password Setelah Deploy

1. Buka project Anda di Dashboard Vercel.
2. Masuk ke **Settings → Environment Variables**.
3. Tambah atau edit variabel **`SITE_PASSWORD`** dengan password baru Anda.
4. Masuk ke tab **Deployments**, klik ikon **⋯** pada deployment terbaru, lalu pilih **Redeploy** agar password baru langsung berlaku.

### Keluar (Logout)

Pengunjung dapat mengakhiri sesi login (masa berlaku cookie 7 hari) dengan membuka alamat:

```text
https://domain-anda.vercel.app/__logout
```

### Opsi 2: Vercel CLI

1. Install **Node.js** terlebih dahulu (dari [https://nodejs.org](https://nodejs.org)), karena `npx` membutuhkan Node.js.
2. Buka terminal/PowerShell di dalam folder proyek ini:
   ```powershell
   cd C:\Users\fauzi\.gemini\antigravity\scratch\pv-rooftop-simulator
   ```
3. Login ke akun Vercel:
   ```powershell
   npx vercel login
   ```
4. Deploy ke produksi:
   ```powershell
   npx vercel --prod
   ```
