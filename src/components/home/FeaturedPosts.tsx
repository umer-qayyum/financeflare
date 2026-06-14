import Image from 'next/image'
import Link from 'next/link'
import { Clock, ArrowRight } from 'lucide-react'
import { BlogPost } from '@/types/contentful'
import { CategoryBadge } from '@/components/common/CategoryBadge'
import { getImageUrl, getReadingTime, formatDate } from '@/lib/contentful/helpers'

interface Props {
  posts: BlogPost[]
}

export function FeaturedPosts({ posts }: Props) {
  if (!posts.length) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>
            Editor&apos;s Picks
          </p>
          <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-playfair)' }}>
            Featured Stories
          </h2>
        </div>
        <Link
          href="/blog"
          className="hidden sm:flex items-center gap-1.5 text-sm font-medium transition-colors hover:gap-2.5"
          style={{ color: 'var(--accent)' }}
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post, i) => {
          const fields = post.fields
          const category = fields.category?.fields
          const author = fields.author?.fields
          const imageUrl = getImageUrl(fields.featuredImage, 700, 400)
          const readingTime = getReadingTime(fields.content)

          return (
            <article
              key={post.sys.id}
              className="group relative rounded-2xl overflow-hidden border border-[var(--border)] hover:shadow-xl hover:border-[var(--accent)]/30 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={imageUrl}
                  alt={fields.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  {category && (
                    <CategoryBadge
                      name={category.name}
                      slug={category.slug}
                      color={category.color}
                      className="mb-3"
                    />
                  )}
                  <h3
                    className="text-white font-bold leading-tight mb-2 group-hover:text-[var(--accent)] transition-colors"
                    style={{
                      fontFamily: 'var(--font-playfair)',
                      fontSize: 'clamp(1.1rem, 2.5vw, 1.375rem)',
                    }}
                  >
                    <Link href={`/blog/${fields.slug}`} className="stretched-link">
                      {fields.title}
                    </Link>
                  </h3>
                  <div className="flex items-center gap-3 text-white/70 text-xs">
                    <span>{author?.name ?? 'FinanceFlare'}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {readingTime} min
                    </span>
                    <span>·</span>
                    <span>{formatDate(fields.publishedDate)}</span>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
