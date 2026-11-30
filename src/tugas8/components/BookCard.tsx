import { Link } from 'react-router-dom';
import type { BookSummary } from '../types';
import { FavoriteButton } from './FavoriteButton';

function getCoverUrl(coverId: number | undefined): string | null {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : null;
}

export function BookCard({ book }: { book: BookSummary }) {
  const coverUrl = getCoverUrl(book.coverId);

  return (
    <article className="tugas8-book-card">
      <Link to={`/books/${book.id}`} className="tugas8-book-cover-link">
        {coverUrl ? (
          <img
            className="tugas8-book-cover"
            src={coverUrl}
            alt={`Sampul ${book.title}`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.hidden = true;
            }}
          />
        ) : (
          <span className="tugas8-cover-placeholder" aria-hidden="true">Buku</span>
        )}
      </Link>
      <div className="tugas8-book-card-content">
        <h3><Link to={`/books/${book.id}`}>{book.title}</Link></h3>
        <p className="tugas8-book-author">{book.authors.slice(0, 2).join(', ') || 'Penulis tidak diketahui'}</p>
        <p className="tugas8-book-meta">
          {book.firstPublishYear ?? 'Tahun tidak tersedia'}
          {book.editionCount > 0 ? ` · ${book.editionCount} edisi` : ''}
        </p>
        <div className="tugas8-book-card-actions">
          <Link className="tugas8-text-link" to={`/books/${book.id}`}>Lihat detail</Link>
          <FavoriteButton book={book} />
        </div>
      </div>
    </article>
  );
}
