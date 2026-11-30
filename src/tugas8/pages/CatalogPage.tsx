import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookGrid } from '../components/BookGrid';
import { Pagination } from '../components/Pagination';
import { SearchForm } from '../components/SearchForm';
import { StatusPanel } from '../components/StatusPanel';
import { useBookSearch } from '../hooks/useBookSearch';
import { BOOK_PAGE_SIZE, BOOK_SORTS, BOOK_SUBJECTS, type BookSort } from '../types';

const DEFAULT_QUERY = 'fiction';

function parsePage(value: string | null): number {
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? DEFAULT_QUERY;
  const subjectValue = searchParams.get('subject') ?? '';
  const subject = BOOK_SUBJECTS.some((item) => item.value === subjectValue) ? subjectValue : '';
  const rawSort = searchParams.get('sort') ?? 'relevance';
  const sort: BookSort = BOOK_SORTS.find((item) => item.value === rawSort)?.value ?? 'relevance';
  const page = parsePage(searchParams.get('page'));
  const [draftQuery, setDraftQuery] = useState(query);
  const { status, books, totalCount, error, retry } = useBookSearch({
    query,
    subject,
    sort,
    page,
  });

  useEffect(() => setDraftQuery(query), [query]);

  function updateUrl(values: Record<string, string>) {
    const nextParams = new URLSearchParams(searchParams);
    Object.entries(values).forEach(([key, value]) => {
      if (value) {
        nextParams.set(key, value);
      } else {
        nextParams.delete(key);
      }
    });
    setSearchParams(nextParams);
  }

  function handleSearch(value: string) {
    updateUrl({ q: value || DEFAULT_QUERY, page: '1' });
  }

  const totalPages = Math.ceil(totalCount / BOOK_PAGE_SIZE);

  return (
    <section className="tugas8-page">
      <div className="tugas8-page-heading">
        <p className="tugas8-eyebrow">Tugas 8 · React Routing &amp; Data Fetching</p>
        <h1>Jelajahi katalog buku</h1>
        <p>
          Temukan buku dari Open Library, simpan ke koleksi, dan tulis catatan pribadi.
          Pencarian, kategori, urutan, dan halaman tersimpan pada URL.
        </p>
      </div>

      <SearchForm
        query={draftQuery}
        subject={subject}
        sort={sort}
        onQueryChange={setDraftQuery}
        onSearch={handleSearch}
        onSubjectChange={(value) => updateUrl({ subject: value, page: '1' })}
        onSortChange={(value) => updateUrl({ sort: value === 'relevance' ? '' : value, page: '1' })}
      />

      <div className="tugas8-results-heading">
        <div>
          <h2>Hasil pencarian</h2>
          {status === 'success' && (
            <p>{totalCount.toLocaleString('id-ID')} buku ditemukan · halaman {page}</p>
          )}
        </div>
        <span className="tugas8-api-badge">Data API publik</span>
      </div>

      {status === 'loading' && (
        <StatusPanel kind="loading" title="Memuat buku..." message="Mengambil data dari Open Library." />
      )}
      {status === 'error' && (
        <StatusPanel
          kind="error"
          title="Katalog gagal dimuat"
          message={`${error} Periksa koneksi internet, lalu coba lagi.`}
          onRetry={retry}
        />
      )}
      {status === 'success' && books.length === 0 && (
        <StatusPanel
          kind="empty"
          title="Buku tidak ditemukan"
          message="Coba kata kunci atau kategori lain. Hasil kosong juga dapat terjadi jika halaman yang diminta berada di luar jangkauan."
        />
      )}
      {status === 'success' && books.length > 0 && (
        <>
          <BookGrid books={books} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(nextPage) => updateUrl({ page: String(nextPage) })}
          />
        </>
      )}
    </section>
  );
}
