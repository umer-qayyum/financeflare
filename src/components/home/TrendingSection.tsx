import Link from 'next/link'
import { Flame } from 'lucide-react'
import { BlogPost } from '@/types/contentful'
import { PostCard } from '@/components/blog/PostCard'
import { getImageUrl, getReadingTime } from '@/lib/contentful/helpers'

interface Props {
  posts: BlogPost[]
  compact?: boolean
}

export function TrendingSection({ posts, compact = false }: Props) {
  if (!posts.length) return null

  if (compact) {
    return (
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Flame size={16} style={{ color: 'var(--accent-amber)' }} />
          <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
            Trending
          </h3>
        </div>
        <div className="flex flex-col gap-1">
          {posts.map((post, i) => {
            const fields = post.fields
            const category = fields.category?.fields
            const author = fields.author?.fields

            return (
              <PostCard
                key={post.sys.id}
                title={fields.title}
                slug={fields.slug}
                excerpt={fields.excerpt}
                featuredImageUrl={getImageUrl(fields.featuredImage, 160, 160)}
                category={{
                  name: category?.name ?? 'General',
                  slug: category?.slug ?? '',
                  color: category?.color,
                }}
                author={{ name: author?.name ?? 'FinanceFlare' }}
                publishedDate={fields.publishedDate}
                readingTime={getReadingTime(fields.content)}
                variant="horizontal"
              />
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <section className="py-16" style={{ background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Flame size={24} style={{ color: 'var(--accent-amber)' }} />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent-amber)' }}>
              Most Popular
            </p>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-playfair)' }}>
              Trending Now
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-0 divide-y divide-[var(--border)]">
          {posts.map((post, i) => {
            const fields = post.fields
            const category = fields.category?.fields
            const author = fields.author?.fields

            return (
              <div
                key={post.sys.id}
                className="flex items-center gap-6 py-5 group animate-fade-in-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span
                  className="text-3xl font-black w-10 text-center shrink-0"
                  style={{ color: i === 0 ? 'var(--accent-amber)' : 'var(--border)' }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  {category && (
                    <Link
                      href={`/category/${category.slug}`}
                      className="text-xs font-semibold uppercase tracking-wider mb-1 block transition-opacity hover:opacity-80"
                      style={{ color: category.color ?? 'var(--accent)' }}
                    >
                      {category.name}
                    </Link>
                  )}
                  <Link
                    href={`/blog/${fields.slug}`}
                    className="text-base font-semibold leading-snug block mb-1 text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors"
                  >
                    {fields.title}
                  </Link>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {author?.name ?? 'FinanceFlare'} · {getReadingTime(fields.content)} min read
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
