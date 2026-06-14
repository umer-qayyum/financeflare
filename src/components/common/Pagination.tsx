import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface Props {
  currentPage: number
  totalPages: number
  basePath: string
}

function getPageHref(basePath: string, page: number): string {
  const url = new URL(basePath, 'http://localhost')
  url.searchParams.set('page', String(page))
  return `${url.pathname}?${url.searchParams.toString()}`
}

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const pages: (number | '...')[] = []

  if (current <= 4) {
    pages.push(1, 2, 3, 4, 5, '...', total)
  } else if (current >= total - 3) {
    pages.push(1, '...', total - 4, total - 3, total - 2, total - 1, total)
  } else {
    pages.push(1, '...', current - 1, current, current + 1, '...', total)
  }

  return pages
}

export function Pagination({ currentPage, totalPages, basePath }: Props) {
  if (totalPages <= 1) return null

  const pages = getPageNumbers(currentPage, totalPages)

  return (
    <nav
      className="flex items-center justify-center gap-2 mt-12"
      aria-label="Pagination"
    >
      {/* Prev */}
      {currentPage > 1 ? (
        <Link
          href={getPageHref(basePath, currentPage - 1)}
          aria-label="Previous page"
          className="w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
        >
          <ChevronLeft size={16} />
        </Link>
      ) : (
        <span className="w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] opacity-40 cursor-not-allowed">
          <ChevronLeft size={16} />
        </span>
      )}

      {/* Page numbers */}
      {pages.map((page, i) =>
        page === '...' ? (
          <span
            key={`ellipsis-${i}`}
            className="w-10 h-10 flex items-center justify-center text-sm"
            style={{ color: 'var(--text-secondary)' }}
          >
            …
          </span>
        ) : (
          <Link
            key={page}
            href={getPageHref(basePath, page)}
            aria-label={`Page ${page}`}
            aria-current={currentPage === page ? 'page' : undefined}
            className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-200',
              currentPage === page
                ? 'text-black font-semibold'
                : 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            )}
            style={
              currentPage === page
                ? { background: 'var(--accent)' }
                : {}
            }
          >
            {page}
          </Link>
        )
      )}

      {/* Next */}
      {currentPage < totalPages ? (
        <Link
          href={getPageHref(basePath, currentPage + 1)}
          aria-label="Next page"
          className="w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
        >
          <ChevronRight size={16} />
        </Link>
      ) : (
        <span className="w-10 h-10 rounded-xl flex items-center justify-center border border-[var(--border)] text-[var(--text-secondary)] opacity-40 cursor-not-allowed">
          <ChevronRight size={16} />
        </span>
      )}
    </nav>
  )
}
