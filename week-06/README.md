# Laporan Tugas Pertemuan 6: Git, npm, TypeScript, Vite, dan Environment Variables

## 1. Identitas & Tautan Pengumpulan

* **Nama**: Yusman Alidzar Abdulah
* **Mata Kuliah**: Pengembangan Aplikasi Web
* **Website Pribadi (Portofolio)**: [https://yusmanalidzar.me](https://yusmanalidzar.me)
* **Katalog Tugas**: [https://yusmanalidzar.me/tugas.html](https://yusmanalidzar.me/tugas.html)
* **Aplikasi Tugas 6**: [https://yusmanalidzar.me/tugas-6.html](https://yusmanalidzar.me/tugas-6.html)
* **Repository GitHub**: [https://github.com/YusmanAlidzar/porto-web-yusman-alidzar](https://github.com/YusmanAlidzar/porto-web-yusman-alidzar)

---

## 2. Ringkasan Fitur Aplikasi Pengelola Daftar Tugas Kuliah

Aplikasi dibangun menggunakan **TypeScript**, **Vite**, dan **Vanilla CSS** (tema Wikipedia Vector) dengan fitur:
1. Menampilkan daftar tugas kuliah beserta ringkasan jumlah tugas (Total, Belum Selesai, Selesai).
2. Menambahkan tugas baru (judul tugas, mata kuliah, deadline, bobot SKS, prioritas, dan penanda tugas penting).
3. Mengedit dan menghapus tugas yang sudah tercatat.
4. Mengubah dan memfilter status tugas (`Belum Selesai` / `Selesai`), tersimpan di `localStorage`.
5. Tampilan rapi dan responsif untuk desktop maupun mobile.

---

## 3. Penjelasan Teknis (Git, npm, TypeScript, Vite, Environment Variables)

### A. Git dan GitHub
* **Git** digunakan untuk mencatat riwayat perubahan kode melalui *commit*, membuat cabang pengembangan (*branch* `main` dan `develop`), menggabungkan perubahan (*merge*), serta menyelesaikan bentrokan kode (*merge conflict*).
* **GitHub** digunakan sebagai repository remote untuk melakukan *push*, *pull*, perbandingan perubahan (*Compare*), dan peninjauan kode melalui *Pull Request* (`develop` -> `main`).
* File `.gitignore` memastikan `node_modules/`, `dist/`, dan `.env` tidak ikut terunggah ke repository GitHub.

### B. npm (Node Package Manager)
* **npm** mengelola library/package proyek melalui `package.json` dan `package-lock.json`.
* **npm scripts**: `dev` (`vite`), `typecheck` (`tsc --noEmit`), `build` (`tsc --noEmit && vite build`), dan `preview` (`vite preview`).
* **dependencies vs devDependencies**: `vite` dan `typescript` ditempatkan di `devDependencies` karena hanya dibutuhkan saat proses pengembangan dan build, bukan saat aplikasi berjalan di browser.
* **Semantic Versioning**: menggunakan format `MAJOR.MINOR.PATCH` (contoh: `^6.0.0` dan `^5.7.2`) untuk menjaga kompatibilitas versi package.

### C. TypeScript
Kode pada folder `src/` menerapkan konsep inti TypeScript secara nyata:
* **Primitive types**: `string`, `number`, `boolean` (pada properti tugas dan ringkasan statistik).
* **Array**: `CourseTask[]` untuk menyimpan daftar tugas kuliah.
* **Interface**: `CourseTask` dan `AppConfig` di `src/types/task.ts`.
* **Type alias dan Union type**: `TaskStatus` (`'belum-selesai' | 'selesai'`), `TaskFilter` (`'semua' | TaskStatus`), dan `TaskPriority` (`'rendah' | 'sedang' | 'tinggi'`).
* **Generics sederhana**: `loadFromStorage<T>`, `saveToStorage<T>`, dan `filterItems<T>` di `src/utils/storage.ts`.

### D. Vite serta Peran Compiler, Transpiler, dan Bundler
* **Compiler / Type Checker (`tsc`)**: memeriksa kesalahan tipe data di seluruh kode TypeScript (`tsc --noEmit`) sebelum build.
* **Transpiler (esbuild di Vite)**: menerjemahkan file `.ts` menjadi `.js` yang dipahami browser saat menjalankan `npm run dev`.
* **Bundler (Vite / Rollup)**: menggabungkan dan mengoptimasi modul JavaScript, CSS, serta halaman HTML (`index.html`, `tugas.html`, `tugas-6.html`) menjadi berkas produksi di folder `dist/` saat `npm run build`.

### E. Environment Variables (`.env` dan `.env.example`)
* `.env` menyimpan konfigurasi non-rahasia lokal (`VITE_APP_NAME`, `VITE_APP_VERSION`, `VITE_APP_AUTHOR`) yang dibaca di TypeScript lewat `import.meta.env`.
* `.env.example` di-commit ke GitHub sebagai template struktur variabel bagi pengembang lain.
* `.env` masuk ke `.gitignore`, dan tidak ada password atau API key rahasia yang disimpan di kode client-side atau ditampilkan di website.

---

## 4. Bukti Screenshot Git & GitHub

### 4.1 Perbandingan Branch (`main` vs `develop`)
![Comparing Branch main dan develop](./01-comparing-branch.jpg)

### 4.2 Pull Request (`develop` -> `main`)
![Pull Request di GitHub](./02-pull-request.jpg)

### 4.3 Riwayat Commit pada Pull Request
![Daftar Commit pada Pull Request](./03-pr-commits.jpg)

### 4.4 Simulasi & Penyelesaian Merge Conflict (`index.html`)
![Merge Conflict di VS Code dan Terminal](./04-merge-conflict.jpg)
