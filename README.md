# PV Rooftop Mechanical Simulator V3.2.3

Aplikasi web statis mandiri (**PV Rooftop Mechanical Simulator V3.2.3**) untuk konfigurasi, inspeksi mekanis, perbandingan sistem mounting, gambar teknik A3, dan simulasi lintasan matahari.

## Struktur Proyek

- `index.html` — Aplikasi web utama (HTML, CSS, dan JavaScript lengkap dalam satu file).
- `vercel.json` — Konfigurasi Vercel statis (`cleanUrls: true`).
- `README.md` — Panduan singkat deployment ke Vercel.

## Cara Deploy ke Vercel

### Opsi 1: Vercel Dashboard + GitHub (Direkomendasikan)

1. Upload atau push seluruh isi folder proyek ini ke repository GitHub baru.
2. Buka [https://vercel.com/new](https://vercel.com/new) dan login ke akun Vercel Anda.
3. Pilih **Import** pada repository GitHub tersebut.
4. Pastikan pengaturan proyek:
   - **Framework Preset:** `Other`
   - **Build Command:** *(kosongkan)*
   - **Output Directory:** `.`
5. Klik **Deploy** dan tunggu hingga URL publik Vercel aktif.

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
