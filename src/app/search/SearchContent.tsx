'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, Loader2 } from 'lucide-react'
import { SearchBar } from '@/components/common/SearchBar'
import { PostCard } from '@/components/blog/PostCard'
import { PostCardProps } from '@/types/contentful'

interface SearchResult extends PostCardProps {
  id: string
}

interface ApiResponse {
  posts: SearchResult[]
  total: number
}

export function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const query = searchParams.get('q') ?? ''

  const [results, setResults] = useState<SearchResult[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const fetchResults = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([])
      setTotal(0)
      setSearched(false)
      return
    }
    setLoading(true)
    setSearched(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
      const data: ApiResponse = await res.json()
      setResults(data.posts)
      setTotal(data.total)
    } catch {
      setResults([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchResults(query)
  }, [query, fetchResults])

  return (
    <div className="pt-16 min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Search hero */}
      <div className="py-16" style={{ background: 'var(--surface)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Search size={20} style={{ color: 'var(--accent)' }} />
            <h1
              className="text-3xl font-bold"
              style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
            >
              Search Articles
            </h1>
          </div>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
            Explore thousands of articles on finance, crypto, business, and more.
          </p>
          <SearchBar
            defaultValue={query}
            placeholder="Search articles, topics, authors…"
            autoFocus
          />
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading && (
          <div className="flex items-center justify-center py-24">
            <Loader2 size={32} className="animate-spin" style={{ color: 'var(--accent)' }} />
          </div>
        )}

        {!loading && searched && (
          <>
            <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
              {total > 0
                ? `${total} result${total !== 1 ? 's' : ''} for "${query}"`
                : `No results for "${query}"`}
            </p>

            {total === 0 ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Nothing found
                </h2>
                <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
                  Try different keywords or browse our categories.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Finance', 'Bitcoin', 'Investing', 'Business', 'Jobs'].map((s) => (
                    <button
                      key={s}
                      onClick={() => router.push(`/search?q=${s}`)}
                      className="px-4 py-2 rounded-full text-sm border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((post, i) => (
                  <div
                    key={post.id}
                    className="animate-fade-in-up"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <PostCard
                      title={post.title}
                      slug={post.slug}
                      excerpt={post.excerpt}
                      featuredImageUrl={post.featuredImageUrl}
                      category={post.category}
                      author={post.author}
                      publishedDate={post.publishedDate}
                      readingTime={post.readingTime}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {!loading && !searched && (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">💡</div>
            <p className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
              Start typing to search
            </p>
            <p style={{ color: 'var(--text-secondary)' }}>
              Enter keywords above to find articles.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
