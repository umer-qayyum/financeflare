import { PostCard } from './PostCard'
import { BlogPost } from '@/types/contentful'
import { getImageUrl, getReadingTime } from '@/lib/contentful/helpers'

interface Props {
  posts: BlogPost[]
}

export function PostGrid({ posts }: Props) {
  if (!posts.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-3xl"
          style={{ background: 'var(--surface-raised)' }}
        >
          📭
        </div>
        <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
          No posts found
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Check back soon for new articles.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post, i) => {
        const fields = post.fields
        const catFields = fields.category?.fields
        const authorFields = fields.author?.fields

        return (
          <div
            key={post.sys.id}
            className="animate-fade-in-up"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <PostCard
              title={typeof fields.title === 'string' ? fields.title : ''}
              slug={typeof fields.slug === 'string' ? fields.slug : ''}
              excerpt={typeof fields.excerpt === 'string' ? fields.excerpt : ''}
              featuredImageUrl={getImageUrl(fields.featuredImage, 640, 360)}
              category={{
                name: catFields?.name ?? 'Uncategorized',
                slug: catFields?.slug ?? '',
                color: catFields?.color,
              }}
              author={{
                name: authorFields?.name ?? 'FinanceFlare',
                avatarUrl: authorFields?.avatar
                  ? getImageUrl(authorFields.avatar, 56, 56)
                  : undefined,
              }}
              publishedDate={fields.publishedDate}
              readingTime={getReadingTime(fields.content)}
              tags={fields.tags}
              priority={i < 3}
            />
          </div>
        )
      })}
    </div>
  )
}
