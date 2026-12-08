import { getPageNumbers } from "../utils/getPageNumbers"

function PageButton({ className = "", ...props }) {
  return <button className={`page-button ${className}`} {...props} />
}

export function Pagination({ page, totalPages, onPageChange, disabled }) {
  if (totalPages <= 1) return null

  return (
    <nav aria-label="Pagination" className="pagination">
      <PageButton
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1 || disabled}
        aria-label="Previous page"
      >
        ‹
      </PageButton>

      {getPageNumbers(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="page-gap">
            …
          </span>
        ) : (
          <PageButton
            key={p}
            onClick={() => onPageChange(p)}
            disabled={disabled}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
            className={p === page ? "current" : ""}
          >
            {p}
          </PageButton>
        ),
      )}

      <PageButton
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages || disabled}
        aria-label="Next page"
      >
        ›
      </PageButton>
    </nav>
  )
}