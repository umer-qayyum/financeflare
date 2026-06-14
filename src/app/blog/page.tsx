import type { Metadata } from 'next'
import Link from 'next/link'
import { PostGrid } from '@/components/blog/PostGrid'
import { Pagination } from '@/components/common/Pagination'
import { HeaderAd } from '@/components/ads/HeaderAd'
import { getPosts, getCategories } from '@/lib/contentful/queries'

const POSTS_PER_PAGE = 9

interface SearchParams {
  page?: string
  category?: string
  tag?: string
}

interface Props {
  searchParams: Promise<SearchParams>
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const category = params.category

  return {
    title: category ? `${category} Articles` : 'Blog — All Articles',
    description: `Browse our latest articles on finance, crypto, online earning, and business.`,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/blog`,
    },
  }
}

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams
  const currentPage = Math.max(1, Number(params.page ?? 1))
  const categorySlug = params.category
  const tag = params.tag

  const [{ posts, total }, categories] = await Promise.all([
    getPosts({
      page: currentPage,
      limit: POSTS_PER_PAGE,
      categorySlug,
      tag,
    }),
    getCategories(),
  ])

  const totalPages = Math.ceil(total / POSTS_PER_PAGE)

  const pageTitle = categorySlug
    ? `${categories.find((c) => c.fields.slug === categorySlug)?.fields.name ?? categorySlug} Articles`
    : tag
    ? `Articles tagged: ${tag}`
    : 'All Articles'

  return (
    <div className="pt-16 min-h-screen" style={{ background: 'var(--background)' }}>
      <HeaderAd />

      {/* Header */}
      <div className="py-14" style={{ background: 'var(--surface)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
            {categorySlug ? 'Category' : tag ? 'Tag' : 'Archive'}
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold mb-6"
            style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
          >
            {pageTitle}
          </h1>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog"
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                !categorySlug && !tag
                  ? 'text-black border-transparent'
                  : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
              style={!categorySlug && !tag ? { background: 'var(--accent)' } : {}}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.sys.id}
                href={`/blog?category=${cat.fields.slug}`}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                  categorySlug === cat.fields.slug
                    ? 'text-black border-transparent'
                    : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
                style={
                  categorySlug === cat.fields.slug
                    ? {
                        background: cat.fields.color ?? 'var(--accent)',
                        borderColor: 'transparent',
                      }
                    : {}
                }
              >
                {cat.fields.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
          {total} article{total !== 1 ? 's' : ''} found
        </div>
        <PostGrid posts={posts} />
        <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/blog" />
      </div>
    </div>
  )
}
