import type { BookSummary } from '../types';
import { useBookContext } from '../context/BookContext';

export function FavoriteButton({ book }: { book: BookSummary }) {
  const { isFavorite, toggleFavorite } = useBookContext();
  const saved = isFavorite(book.id);

  return (
    <button
      type="button"
      className={`tugas8-favorite-button${saved ? ' is-saved' : ''}`}
      aria-pressed={saved}
      aria-label={saved ? `Hapus ${book.title} dari koleksi` : `Simpan ${book.title} ke koleksi`}
      onClick={() => toggleFavorite(book)}
    >
      {saved ? 'Tersimpan' : 'Simpan'}
    </button>
  );
}
