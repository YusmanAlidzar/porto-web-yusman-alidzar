export function AboutPage() {
  return (
    <article className="tugas8-page tugas8-about">
      <p className="tugas8-eyebrow">Tentang aplikasi</p>
      <h1>Data buku terbuka, tanpa API berbayar</h1>
      <p>
        Book Explorer mengambil data katalog dan detail karya dari
        {' '}<a href="https://openlibrary.org/developers/api" target="_blank" rel="noreferrer">
          Open Library API
        </a>
        . Endpoint baca bersifat publik dan tidak membutuhkan API key, langganan, atau layanan
        berbayar. Sampul menggunakan layanan sampul Open Library.
      </p>
      <p>
        Pencarian, kategori, pengurutan, dan pagination berada di URL agar halaman dapat dibagikan.
        Koleksi buku dan catatan pribadi disimpan lokal di browser melalui <code>localStorage</code>;
        data tersebut tidak dikirim ke server.
      </p>
      <p>
        Aplikasi memuat data secara langsung dari API publik, sehingga ketersediaan katalog
        bergantung pada koneksi internet dan layanan Open Library.
      </p>
    </article>
  );
}
