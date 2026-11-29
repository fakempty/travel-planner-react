interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  disabled?: boolean;
  onPageChange: (nextPage: number) => void;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  disabled = false,
  onPageChange,
}: PaginationProps) {
  if (totalItems === 0) {
    return null;
  }

  return (
    <nav className="pagination" aria-label="Пагінація напрямків">
      <button
        type="button"
        className="btn btn--secondary"
        disabled={disabled || page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        Назад
      </button>

      <span className="pagination__info">
        Сторінка <strong>{page}</strong> з <strong>{totalPages}</strong> (всього:{' '}
        {totalItems})
      </span>

      <button
        type="button"
        className="btn btn--secondary"
        disabled={disabled || page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Далі
      </button>
    </nav>
  );
}
