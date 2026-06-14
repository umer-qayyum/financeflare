import { Suspense } from 'react'
import { SearchContent } from './SearchContent'

export const metadata = {
  title: 'Search Articles',
  description: 'Search our library of finance, crypto, and business articles.',
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-16 min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  )
}
