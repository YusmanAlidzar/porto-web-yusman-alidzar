import { BOOK_PAGE_SIZE } from '../types';
import type { BookDetails, BookSearchOptions, BookSearchResult, BookSummary } from '../types';

const API_BASE = 'https://openlibrary.org';
const SEARCH_FIELDS = [
  'key',
  'title',
  'author_name',
  'first_publish_year',
  'cover_i',
  'edition_count',
];

type JsonRecord = Record<string, unknown>;

function asRecord(value: unknown): JsonRecord | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as JsonRecord)
    : null;
}

function asStringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

function asNumber(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) ? value : undefined;
}

function asDescription(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }
  const record = asRecord(value);
  return record && typeof record.value === 'string' ? record.value : '';
}

async function fetchJson(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Open Library merespons dengan status ${response.status}.`);
  }

  return response.json() as Promise<unknown>;
}

function parseBook(value: unknown): BookSummary | null {
  const record = asRecord(value);
  const key = record?.key;
  const title = record?.title;

  if (!record || typeof key !== 'string' || typeof title !== 'string') {
    return null;
  }

  const id = key.match(/^\/works\/(OL\d+W)$/)?.[1];
  if (!id) {
    return null;
  }

  return {
    id,
    title: title.trim() || 'Judul tidak tersedia',
    authors: asStringList(record.author_name),
    firstPublishYear: asNumber(record.first_publish_year),
    coverId: asNumber(record.cover_i),
    editionCount: asNumber(record.edition_count) ?? 0,
    subjects: asStringList(record.subject).slice(0, 5),
  };
}

export async function searchBooks(
  options: BookSearchOptions,
  signal: AbortSignal
): Promise<BookSearchResult> {
  const params = new URLSearchParams({
    q: options.query.trim() || 'fiction',
    fields: SEARCH_FIELDS.join(','),
    page: String(options.page),
    limit: String(BOOK_PAGE_SIZE),
  });

  if (options.subject) {
    params.set('subject', options.subject);
  }
  if (options.sort !== 'relevance') {
    params.set('sort', options.sort);
  }

  const response = asRecord(
    await fetchJson(`${API_BASE}/search.json?${params.toString()}`, signal)
  );
  if (!response || !Array.isArray(response.docs)) {
    throw new Error('Format data pencarian Open Library tidak dikenali.');
  }

  const books = response.docs
    .map(parseBook)
    .filter((book): book is BookSummary => book !== null);
  const totalCount = asNumber(response.numFound) ?? asNumber(response.num_found) ?? 0;

  return { books, totalCount };
}

function getAuthorKeys(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((item) => {
    const record = asRecord(item);
    const author = asRecord(record?.author);
    const key = author?.key;
    const id = typeof key === 'string' ? key.match(/^\/authors\/(OL\d+A)$/)?.[1] : undefined;
    return id ? [id] : [];
  });
}

async function getAuthorName(authorId: string, signal: AbortSignal): Promise<string> {
  const record = asRecord(await fetchJson(`${API_BASE}/authors/${authorId}.json`, signal));
  if (!record || typeof record.name !== 'string') {
    throw new Error(`Nama author ${authorId} tidak tersedia dari Open Library.`);
  }
  return record.name;
}

async function getEditionCount(workId: string, signal: AbortSignal): Promise<number> {
  const params = new URLSearchParams({
    q: `key:"/works/${workId}"`,
    fields: 'key,edition_count',
    limit: '1',
  });
  const response = asRecord(
    await fetchJson(`${API_BASE}/search.json?${params.toString()}`, signal)
  );
  const matchingWork = Array.isArray(response?.docs)
    ? response.docs.map(asRecord).find((work) => work?.key === `/works/${workId}`)
    : undefined;
  const editionCount = asNumber(matchingWork?.edition_count);

  if (editionCount === undefined) {
    throw new Error('Jumlah edisi buku tidak tersedia dari Open Library.');
  }
  return editionCount;
}

export async function getBookDetails(workId: string, signal: AbortSignal): Promise<BookDetails> {
  if (!/^OL\d+W$/.test(workId)) {
    throw new Error('ID buku pada URL tidak valid.');
  }

  const record = asRecord(await fetchJson(`${API_BASE}/works/${workId}.json`, signal));
  if (!record || typeof record.title !== 'string') {
    throw new Error('Detail buku tidak ditemukan di Open Library.');
  }

  const authorKeys = getAuthorKeys(record.authors);
  const [authors, editionCount] = await Promise.all([
    Promise.all(authorKeys.slice(0, 4).map((authorId) => getAuthorName(authorId, signal))),
    getEditionCount(workId, signal),
  ]);
  const covers = Array.isArray(record.covers) ? record.covers : [];
  const coverId = covers.find(
    (cover): cover is number => typeof cover === 'number' && Number.isFinite(cover)
  );
  const yearMatch =
    typeof record.first_publish_date === 'string'
      ? record.first_publish_date.match(/\b\d{4}\b/)
      : null;

  return {
    id: workId,
    title: record.title,
    authors,
    firstPublishYear: yearMatch ? Number(yearMatch[0]) : undefined,
    coverId,
    editionCount,
    subjects: asStringList(record.subjects).slice(0, 20),
    description: asDescription(record.description),
    firstPublishDate:
      typeof record.first_publish_date === 'string' ? record.first_publish_date : undefined,
    authorKeys,
  };
}
