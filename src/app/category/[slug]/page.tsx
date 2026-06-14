import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostGrid } from '@/components/blog/PostGrid'
import { Pagination } from '@/components/common/Pagination'
import { HeaderAd } from '@/components/ads/HeaderAd'
import {
  getCategoryBySlug,
  getCategories,
  getPosts,
} from '@/lib/contentful/queries'

const POSTS_PER_PAGE = 9

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ page?: string }>
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map((cat) => ({ slug: cat.fields.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) return {}

  const fields = category.fields
  return {
    title: `${fields.name} Articles`,
    description: fields.description ?? `Browse all ${fields.name} articles on FinanceFlare.`,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/category/${slug}`,
    },
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params
  const sp = await searchParams
  const currentPage = Math.max(1, Number(sp.page ?? 1))

  const category = await getCategoryBySlug(slug)
  if (!category) notFound()

  const { posts, total } = await getPosts({
    page: currentPage,
    limit: POSTS_PER_PAGE,
    categorySlug: slug,
  })

  const totalPages = Math.ceil(total / POSTS_PER_PAGE)
  const fields = category.fields
  const color = fields.color ?? 'var(--accent)'

  return (
    <div className="pt-16 min-h-screen">
      <HeaderAd />

      {/* Category header */}
      <div
        className="py-16 relative overflow-hidden"
        style={{ background: 'var(--surface)' }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{ background: `linear-gradient(135deg, ${color} 0%, transparent 60%)` }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold mb-4"
            style={{
              background: `${color}20`,
              color,
              border: `1px solid ${color}40`,
            }}
          >
            Category
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold mb-3"
            style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
          >
            {fields.name}
          </h1>
          {fields.description && typeof fields.description === 'string' && (
            <p className="text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {fields.description}
            </p>
          )}
          <p className="mt-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {total} article{total !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <PostGrid posts={posts} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath={`/category/${slug}`}
        />
      </div>
    </div>
  )
}
