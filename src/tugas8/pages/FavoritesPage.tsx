import { BookGrid } from '../components/BookGrid';
import { StatusPanel } from '../components/StatusPanel';
import { useBookContext } from '../context/BookContext';

export function FavoritesPage() {
  const { favorites } = useBookContext();

  return (
    <section className="tugas8-page">
      <div className="tugas8-page-heading">
        <p className="tugas8-eyebrow">Koleksi lokal</p>
        <h1>Buku tersimpan</h1>
        <p>Koleksi disimpan di browser ini dan dapat dibuka kembali tanpa akun.</p>
      </div>
      {favorites.length === 0 ? (
        <StatusPanel
          kind="empty"
          title="Koleksi masih kosong"
          message="Simpan buku dari katalog untuk menambahkannya ke koleksi pribadi."
        />
      ) : (
        <BookGrid books={favorites} />
      )}
    </section>
  );
}
