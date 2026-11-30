import { Link, useParams } from 'react-router-dom';
import { BookNoteForm } from '../components/BookNoteForm';
import { FavoriteButton } from '../components/FavoriteButton';
import { StatusPanel } from '../components/StatusPanel';
import { useBookContext } from '../context/BookContext';
import { useBookDetails } from '../hooks/useBookDetails';

export function BookDetailPage() {
  const { workId = '' } = useParams();
  const { status, book, error, retry } = useBookDetails(workId);
  const { notes, saveNote } = useBookContext();

  if (status === 'loading') {
    return (
      <section className="tugas8-page">
        <StatusPanel kind="loading" title="Memuat detail buku..." message="Mengambil informasi dari Open Library." />
      </section>
    );
  }
  if (status === 'error' || !book) {
    return (
      <section className="tugas8-page">
        <StatusPanel
          kind="error"
          title="Detail buku tidak tersedia"
          message={`${error ?? 'Buku tidak ditemukan.'} Pastikan ID buku pada URL valid.`}
          onRetry={retry}
        />
        <Link className="tugas8-text-link" to="/">Kembali ke katalog</Link>
      </section>
    );
  }

  const coverUrl = book.coverId
    ? `https://covers.openlibrary.org/b/id/${book.coverId}-L.jpg`
    : null;

  return (
    <article className="tugas8-page">
      <Link className="tugas8-back-link" to="/">← Kembali ke katalog</Link>
      <div className="tugas8-detail-layout">
        <div className="tugas8-detail-cover">
          {coverUrl ? (
            <img src={coverUrl} alt={`Sampul ${book.title}`} onError={(event) => {
              event.currentTarget.hidden = true;
            }} />
          ) : (
            <span className="tugas8-cover-placeholder">Sampul tidak tersedia</span>
          )}
        </div>
        <div className="tugas8-detail-content">
          <p className="tugas8-eyebrow">Detail buku · {book.id}</p>
          <h1>{book.title}</h1>
          <p className="tugas8-detail-authors">
            {book.authors.length ? book.authors.join(', ') : 'Penulis tidak diketahui'}
          </p>
          <dl className="tugas8-detail-facts">
            <div>
              <dt>Terbit pertama</dt>
              <dd>{book.firstPublishDate ?? book.firstPublishYear ?? 'Tidak diketahui'}</dd>
            </div>
            <div>
              <dt>Jumlah edisi tercatat</dt>
              <dd>{book.editionCount.toLocaleString('id-ID')}</dd>
            </div>
          </dl>
          {book.subjects.length > 0 && (
            <div className="tugas8-subjects">
              <h2>Topik</h2>
              <ul>
                {book.subjects.map((subject) => <li key={subject}>{subject}</li>)}
              </ul>
            </div>
          )}
          <div className="tugas8-detail-actions">
            <FavoriteButton book={book} />
            <a href={`https://openlibrary.org/works/${book.id}`} target="_blank" rel="noreferrer">
              Buka di Open Library
            </a>
          </div>
        </div>
      </div>

      <section className="tugas8-description">
        <h2>Deskripsi</h2>
        {book.description
          ? <p>{book.description}</p>
          : <p>Belum ada deskripsi untuk buku ini pada Open Library.</p>}
      </section>

      <BookNoteForm
        key={book.id}
        initialValue={notes[book.id] ?? ''}
        onSave={(note) => saveNote(book.id, note)}
      />
    </article>
  );
}
