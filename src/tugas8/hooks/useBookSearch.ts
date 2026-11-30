import { useCallback, useEffect, useState } from 'react';
import { searchBooks } from '../services/openLibrary';
import type { BookSearchOptions, BookSearchResult } from '../types';

type SearchState = {
  status: 'loading' | 'success' | 'error';
  result: BookSearchResult | null;
  error: string | null;
};

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Terjadi kesalahan saat memuat katalog.';
}

export function useBookSearch(options: BookSearchOptions) {
  const { query, subject, sort, page } = options;
  const [reloadKey, setReloadKey] = useState(0);
  const [state, setState] = useState<SearchState>({
    status: 'loading',
    result: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', result: null, error: null });

    void searchBooks({ query, subject, sort, page }, controller.signal)
      .then((result) => {
        setState({ status: 'success', result, error: null });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }
        setState({ status: 'error', result: null, error: getErrorMessage(error) });
      });

    return () => controller.abort();
  }, [page, query, reloadKey, sort, subject]);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  return {
    status: state.status,
    books: state.result?.books ?? [],
    totalCount: state.result?.totalCount ?? 0,
    error: state.error,
    retry,
  };
}
