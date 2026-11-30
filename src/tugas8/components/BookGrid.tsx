import type { BookSummary } from '../types';
import { BookCard } from './BookCard';

export function BookGrid({ books }: { books: BookSummary[] }) {
  return (
    <div className="tugas8-book-grid">
      {books.map((book) => <BookCard key={book.id} book={book} />)}
    </div>
  );
}
