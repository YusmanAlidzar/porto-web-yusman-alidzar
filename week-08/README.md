# Laporan Tugas Pertemuan 8: React Routing, State Management, Data Fetching, dan Application Architecture

## 1. Identitas dan Tautan

- **Nama:** Yusman Alidzar Abdulah
- **NIM:** 1247050022
- **Mata kuliah:** Pengembangan Aplikasi Web
- **Website pribadi:** [yusmanalidzar.me](https://yusmanalidzar.me)
- **Aplikasi Book Explorer:** [yusmanalidzar.me/tugas-8.html](https://yusmanalidzar.me/tugas-8.html)
- **Repository:** [github.com/YusmanAlidzar/porto-web-yusman-alidzar](https://github.com/YusmanAlidzar/porto-web-yusman-alidzar)

> Link demo menggunakan hosting website portofolio yang sudah dikonfigurasi untuk tugas sebelumnya.
> Setelah commit ini diunggah ke GitHub dan deployment Vercel berhasil, halaman dapat dibuka di URL di atas.

## 2. Ringkasan Aplikasi

**Book Explorer** merupakan katalog buku interaktif berbasis React dan TypeScript. Data katalog,
informasi karya, dan sampul diambil dari Open Library. Pengunjung dapat mencari, memfilter,
mengurutkan, membuka detail buku, menyimpan buku, dan menulis catatan pribadi.

### Aplikasi tanpa layanan/API berbayar

- **Open Library Search API** membaca katalog dari `https://openlibrary.org/search.json`.
- **Open Library Works API** dan **Authors API** menyediakan detail karya serta nama penulis.
- **Open Library Covers API** menampilkan sampul buku bila tersedia.
- Endpoint baca yang digunakan tidak memerlukan API key, akun, langganan, atau API gateway.
- Tidak ada SDK, database, atau layanan komersial berbayar dalam aplikasi.
- Koleksi dan catatan disimpan lokal di browser dengan `localStorage`; data tersebut tidak dikirim
  ke server.

Sumber API: [Dokumentasi Open Library Search API](https://openlibrary.org/dev/docs/api/search) dan
[Dokumentasi Open Library APIs](https://openlibrary.org/developers/api).

## 3. Routing dan Navigasi

`HashRouter` digunakan agar aplikasi dapat di-host sebagai berkas statis pada Vercel tanpa
konfigurasi fallback server untuk URL bersarang. Navigasi antarhalaman dikelola oleh React Router,
tanpa memuat ulang seluruh dokumen HTML.

| Route aplikasi | Halaman |
|---|---|
| `#/` | Katalog buku: pencarian, filter, sorting, dan pagination |
| `#/books/:workId` | Detail karya buku berdasarkan ID pada URL (dynamic route) |
| `#/favorites` | Koleksi buku favorit |
| `#/about` | Informasi aplikasi dan sumber API |

Semua halaman berada sebagai nested routes di bawah `AppLayout` melalui `<Outlet />`. Parameter
pencarian `q`, kategori `subject`, pengurutan `sort`, dan halaman `page` disimpan di query URL,
misalnya `/tugas-8.html#/?q=the+hobbit&sort=title&page=1`.

## 4. State Management

- **Local state:** nilai form pencarian, input dan hasil validasi catatan, status loading, serta
  pesan berhasil/gagal dikelola oleh komponen dan custom hooks dengan `useState`.
- **Global state:** `BookProvider` / Context API berbagi data koleksi dan catatan lintas halaman.
- **Server state:** `useBookSearch` dan `useBookDetails` mengambil serta menyimpan status hasil API,
  loading, error, dan fungsi retry. `AbortController` membatalkan fetch lama saat input URL berubah
  atau komponen dilepas.
- **URL state:** `useSearchParams` menjaga kata kunci, kategori, sorting, dan pagination di alamat
  aplikasi sehingga status filter dapat dibagikan atau dipulihkan.
- **Form state:** input pencarian dan catatan menggunakan controlled components. Form catatan
  memvalidasi minimal 10 karakter sebelum disimpan.

## 5. Data Fetching dan Penanganan Kondisi

Logika HTTP dan pemetaan respons dipisahkan ke `src/tugas8/services/openLibrary.ts`. Pencarian
mengambil maksimum 12 hasil per halaman dengan parameter `fields` eksplisit. Aplikasi menyediakan:

- indikator loading pada katalog dan halaman detail;
- pesan error dan tombol untuk mencoba mengambil data lagi;
- pesan empty state untuk hasil pencarian atau koleksi yang kosong;
- validasi ID karya dan penanganan respons API yang tidak sesuai;
- gambar sampul dengan lazy loading pada hasil pencarian.

Semua fitur inti tetap berjalan tanpa key rahasia atau subscription. Koneksi internet dan
ketersediaan Open Library tetap diperlukan untuk memuat data katalog langsung dari API publik.

## 6. Pencarian dan Pengelolaan Data

1. **Search:** pencarian judul atau penulis melalui Open Library Search API.
2. **Filter:** kategori subjek seperti Fantasi, Sains, Sejarah, Komputer, Romansa, dan Biografi.
3. **Sorting:** relevansi, judul A-Z, tahun terbaru, atau tahun terlama melalui API.
4. **Pagination:** 12 hasil per halaman; nomor halaman berada di URL.
5. **Detail:** dynamic route `/books/:workId` memuat deskripsi, penulis, tahun, topik, dan sampul.
6. **Koleksi:** tombol simpan/hapus favorit memakai Context API dan `localStorage`.
7. **Catatan:** formulir controlled dengan validasi dan penyimpanan lokal per ID buku.

## 7. Komponen Reusable dan Custom Hooks

Sekurang-kurangnya lima reusable components dibuat pada folder `src/tugas8/components/`:

| Komponen | Tanggung jawab |
|---|---|
| `AppLayout` | Layout bersama, navigasi, dan nested route outlet |
| `BookGrid` | Render daftar hasil sebagai kartu reusable |
| `BookCard` | Ringkasan sampul, judul, penulis, dan tautan detail |
| `FavoriteButton` | Tombol simpan/hapus koleksi yang menggunakan Context |
| `SearchForm` | Controlled input, filter kategori, dan pilihan sorting |
| `Pagination` | Navigasi hasil dengan keadaan tombol yang terjaga |
| `StatusPanel` | Tampilan loading, error, empty state, dan retry |
| `BookNoteForm` | Form catatan controlled dengan pesan validasi |

Custom hooks: `useBookSearch` untuk server state hasil pencarian dan `useBookDetails` untuk detail
buku berdasarkan ID.

## 8. Struktur Folder

```text
src/tugas8/
  App.tsx
  main.tsx
  tugas8.css
  types.ts
  components/
  context/
    BookContext.tsx
  hooks/
    useBookDetails.ts
    useBookSearch.ts
  pages/
    AboutPage.tsx
    BookDetailPage.tsx
    CatalogPage.tsx
    FavoritesPage.tsx
    NotFoundPage.tsx
  services/
    openLibrary.ts
tugas-8.html
week-08/
  README.md
  01-katalog.png
  02-detail-buku.png
  03-fitur-interaktif.png
  laporan-tugas-week-08.pdf
```

Komponen visual, halaman, hooks, global context, dan akses API dipisahkan untuk membatasi
tanggung jawab dan memudahkan pengembangan.

## 9. Screenshot Aplikasi

### Halaman katalog

![Katalog buku, pencarian, filter, sorting, dan hasil Open Library](./01-katalog.png)

### Detail buku

![Halaman detail buku dari route dinamis](./02-detail-buku.png)

### Fitur simpan dan catatan

![Buku tersimpan dan catatan pribadi berhasil divalidasi serta disimpan](./03-fitur-interaktif.png)

## 10. Menjalankan Aplikasi

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

Halaman masuk aplikasi adalah `tugas-8.html`. URL production memakai hash routes, contohnya:

```text
https://yusmanalidzar.me/tugas-8.html#/
https://yusmanalidzar.me/tugas-8.html#/books/OL27482W
https://yusmanalidzar.me/tugas-8.html#/favorites
```
