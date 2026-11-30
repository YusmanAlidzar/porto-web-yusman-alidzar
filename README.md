# Yusman Alidzar Abdulah - Portofolio & Bank Tugas

Web portofolio pribadi bergaya Wikipedia sekaligus hub pengumpulan tugas mata kuliah **Pengembangan Aplikasi Web**.

## Live
* **Portofolio Utama**: https://yusmanalidzar.me
* **Katalog Tugas**: https://yusmanalidzar.me/tugas.html
* **Aplikasi Tugas 6 (TypeScript + Vite)**: https://yusmanalidzar.me/tugas-6.html
* **Aplikasi Tugas 7 (React Component-Based UI)**: https://yusmanalidzar.me/tugas-7.html

## Stack Teknologi

- **Package Manager**: npm (`package.json`, `npm scripts`)
- **Build Tool & Bundler**: Vite (Multi-Page Application)
- **Bahasa & UI**: React (JSX/TSX), TypeScript, dan HTML5 Semantik
- **Styling**: Vanilla CSS (gaya Wikipedia Vector)
- **Environment Config**: `.env` & `.env.example` (`VITE_APP_NAME`, `VITE_APP_VERSION`, `VITE_APP_AUTHOR`)
- **Hosting**: Vercel (auto-deploy dari GitHub)

## Struktur Halaman

| File | Rute | Keterangan |
|---|---|---|
| `index.html` | `/` atau `/index.html` | Profil diri / Biodata & Data Akademik |
| `tugas.html` | `/tugas.html` | Katalog seluruh tugas matkul |
| `tugas-6.html` | `/tugas-6.html` | Aplikasi Pengelola Daftar Tugas Kuliah (TypeScript + Vite) |
| `tugas-7.html` | `/tugas-7.html` | Website Profil Mahasiswa Interaktif (React Component-Based UI) |

## Menjalankan Secara Lokal

```bash
# 1. Install dependencies
npm install

# 2. Salin template environment variables
cp .env.example .env

# 3. Jalankan development server
npm run dev

# 4. Cek tipe TypeScript & build produksi
npm run typecheck
npm run build
```

## Dokumentasi Tugas per Minggu

- [Tugas 1: Investigasi HTTP Request & Domain](./week-01/README.md)
- [Tugas 6: Git, npm, TypeScript, Vite & Environment Variables](./week-06/README.md) ([PDF](./week-06/laporan-tugas-week-06.pdf))
- [Tugas 7: Component-Based UI Development with React](./week-07/README.md) ([PDF](./week-07/laporan-tugas-week-07.pdf))
