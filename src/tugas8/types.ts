export const BOOK_PAGE_SIZE = 12;

export const BOOK_SUBJECTS = [
  { value: '', label: 'Semua kategori' },
  { value: 'Fantasy', label: 'Fantasi' },
  { value: 'Science', label: 'Sains' },
  { value: 'History', label: 'Sejarah' },
  { value: 'Computers', label: 'Komputer' },
  { value: 'Romance', label: 'Romansa' },
  { value: 'Biography', label: 'Biografi' },
] as const;

export const BOOK_SORTS = [
  { value: 'relevance', label: 'Paling relevan' },
  { value: 'title', label: 'Judul A-Z' },
  { value: 'new', label: 'Tahun terbaru' },
  { value: 'old', label: 'Tahun terlama' },
] as const;

export type BookSort = (typeof BOOK_SORTS)[number]['value'];

export interface BookSummary {
  id: string;
  title: string;
  authors: string[];
  firstPublishYear?: number;
  coverId?: number;
  editionCount: number;
  subjects: string[];
}

export interface BookDetails extends BookSummary {
  description: string;
  firstPublishDate?: string;
  authorKeys: string[];
}

export interface BookSearchOptions {
  query: string;
  subject: string;
  sort: BookSort;
  page: number;
}

export interface BookSearchResult {
  books: BookSummary[];
  totalCount: number;
}
