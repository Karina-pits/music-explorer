import './Pagination.scss'
//«← Назад / Сторінка X з Y / Далі →»; сам ховається, якщо сторінка одна
interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Сторінки списку">
      <button
        type="button"
        className="button button--secondary button--small"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        ← Назад
      </button>
      <span className="pagination__info">
        Сторінка {page} з {totalPages}
      </span>
      <button
        type="button"
        className="button button--secondary button--small"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Далі →
      </button>
    </nav>
  )
}
