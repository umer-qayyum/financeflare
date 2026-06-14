import { BlogPost } from '@/types/contentful'
import { PostCard } from './PostCard'
import { getImageUrl, getReadingTime } from '@/lib/contentful/helpers'

interface Props {
  posts: BlogPost[]
}

export function RelatedPosts({ posts }: Props) {
  if (!posts.length) return null

  return (
    <section className="mt-16 pt-12 border-t border-[var(--border)]">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>
          Keep Reading
        </p>
        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-playfair)' }}>
          Related Articles
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post, i) => {
          const fields = post.fields
          const category = fields.category?.fields
          const author = fields.author?.fields

          return (
            <div key={post.sys.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
              <PostCard
                title={fields.title}
                slug={fields.slug}
                excerpt={fields.excerpt}
                featuredImageUrl={getImageUrl(fields.featuredImage, 640, 360)}
                category={{
                  name: category?.name ?? 'General',
                  slug: category?.slug ?? '',
                  color: category?.color,
                }}
                author={{
                  name: author?.name ?? 'FinanceFlare',
                  avatarUrl: author?.avatar ? getImageUrl(author.avatar, 56, 56) : undefined,
                }}
                publishedDate={fields.publishedDate}
                readingTime={getReadingTime(fields.content)}
              />
            </div>
          )
        })}
      </div>
    </section>
  )
}
