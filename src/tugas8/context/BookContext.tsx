import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { loadFromStorage, saveToStorage } from '../../utils/storage';
import type { BookSummary } from '../types';

const FAVORITES_KEY = 'paw_tugas8_favorites_v1';
const NOTES_KEY = 'paw_tugas8_notes_v1';

interface BookContextValue {
  favorites: BookSummary[];
  notes: Record<string, string>;
  isFavorite: (bookId: string) => boolean;
  toggleFavorite: (book: BookSummary) => void;
  saveNote: (bookId: string, note: string) => void;
}

const BookContext = createContext<BookContextValue | null>(null);

export function BookProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<BookSummary[]>(() =>
    loadFromStorage<BookSummary[]>(FAVORITES_KEY, [])
  );
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    loadFromStorage<Record<string, string>>(NOTES_KEY, {})
  );

  useEffect(() => saveToStorage(FAVORITES_KEY, favorites), [favorites]);
  useEffect(() => saveToStorage(NOTES_KEY, notes), [notes]);

  const favoriteIds = useMemo(() => new Set(favorites.map((book) => book.id)), [favorites]);
  const isFavorite = useCallback((bookId: string) => favoriteIds.has(bookId), [favoriteIds]);
  const toggleFavorite = useCallback((book: BookSummary) => {
    setFavorites((current) =>
      current.some((item) => item.id === book.id)
        ? current.filter((item) => item.id !== book.id)
        : [book, ...current]
    );
  }, []);
  const saveNote = useCallback((bookId: string, note: string) => {
    setNotes((current) => {
      if (!note) {
        const next = { ...current };
        delete next[bookId];
        return next;
      }
      return { ...current, [bookId]: note };
    });
  }, []);

  const value = useMemo(
    () => ({ favorites, notes, isFavorite, toggleFavorite, saveNote }),
    [favorites, isFavorite, notes, saveNote, toggleFavorite]
  );

  return <BookContext.Provider value={value}>{children}</BookContext.Provider>;
}

export function useBookContext(): BookContextValue {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error('useBookContext harus digunakan di dalam BookProvider.');
  }
  return context;
}
