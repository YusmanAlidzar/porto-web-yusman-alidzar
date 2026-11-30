interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className="tugas8-pagination" aria-label="Navigasi halaman hasil">
      <button
        type="button"
        className="tugas8-button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Sebelumnya
      </button>
      <span>Halaman {page} dari {totalPages}</span>
      <button
        type="button"
        className="tugas8-button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Berikutnya
      </button>
    </nav>
  );
}
