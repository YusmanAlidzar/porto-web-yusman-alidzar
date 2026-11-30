import { useCallback, useEffect, useState } from 'react';
import { getBookDetails } from '../services/openLibrary';
import type { BookDetails } from '../types';

type DetailsState = {
  status: 'loading' | 'success' | 'error';
  book: BookDetails | null;
  error: string | null;
};

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Terjadi kesalahan saat memuat detail buku.';
}

export function useBookDetails(workId: string) {
  const [reloadKey, setReloadKey] = useState(0);
  const [state, setState] = useState<DetailsState>({
    status: 'loading',
    book: null,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', book: null, error: null });

    void getBookDetails(workId, controller.signal)
      .then((book) => setState({ status: 'success', book, error: null }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }
        setState({ status: 'error', book: null, error: getErrorMessage(error) });
      });

    return () => controller.abort();
  }, [reloadKey, workId]);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  return { ...state, retry };
}
