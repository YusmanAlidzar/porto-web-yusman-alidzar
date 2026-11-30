/**
 * Membaca data dari localStorage dengan tipe data generik T.
 * Jika data belum ada atau gagal di-parse, mengembalikan nilai fallback.
 */
export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Menyimpan data bertipe generik T ke localStorage dalam format JSON.
 */
export function saveToStorage<T>(key: string, data: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Gagal menyimpan data ke localStorage:', error);
  }
}

/**
 * Fungsi generik sederhana untuk menyaring array berdasarkan kondisi predicate.
 */
export function filterItems<T>(items: T[], predicate: (item: T) => boolean): T[] {
  return items.filter(predicate);
}
