import type { FormEvent } from 'react';
import { BOOK_SORTS, BOOK_SUBJECTS, type BookSort } from '../types';

interface SearchFormProps {
  query: string;
  subject: string;
  sort: BookSort;
  onQueryChange: (value: string) => void;
  onSearch: (value: string) => void;
  onSubjectChange: (value: string) => void;
  onSortChange: (value: BookSort) => void;
}

export function SearchForm({
  query,
  subject,
  sort,
  onQueryChange,
  onSearch,
  onSubjectChange,
  onSortChange,
}: SearchFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(query.trim());
  }

  return (
    <form className="tugas8-search-panel" onSubmit={handleSubmit}>
      <div className="tugas8-search-row">
        <label className="tugas8-search-field">
          <span>Cari buku atau penulis</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Contoh: The Hobbit"
            aria-label="Cari judul atau penulis buku"
          />
        </label>
        <button className="tugas8-button tugas8-button-primary" type="submit">
          Cari buku
        </button>
      </div>

      <div className="tugas8-filter-row">
        <label>
          <span>Kategori</span>
          <select value={subject} onChange={(event) => onSubjectChange(event.target.value)}>
            {BOOK_SUBJECTS.map((item) => (
              <option key={item.value || 'all'} value={item.value}>{item.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Urutkan</span>
          <select
            value={sort}
            onChange={(event) => {
              const selected = BOOK_SORTS.find((item) => item.value === event.target.value);
              onSortChange(selected?.value ?? 'relevance');
            }}
          >
            {BOOK_SORTS.map((item) => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
        </label>
      </div>
    </form>
  );
}
