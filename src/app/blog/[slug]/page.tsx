import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Clock, Calendar } from 'lucide-react'
import { RichTextRenderer } from '@/components/blog/RichTextRenderer'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { RelatedPosts } from '@/components/blog/RelatedPosts'
import { AuthorCard } from '@/components/blog/AuthorCard'
import { TagList } from '@/components/blog/TagList'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { CategoryBadge } from '@/components/common/CategoryBadge'
import { SidebarAd } from '@/components/ads/SidebarAd'
import { JsonLd } from '@/components/seo/JsonLd'
import { TrendingSection } from '@/components/home/TrendingSection'
import {
  getPostBySlug,
  getRelatedPosts,
  getTrendingPosts,
  getAllPostSlugs,
} from '@/lib/contentful/queries'
import { getImageUrl, getReadingTime, formatDate } from '@/lib/contentful/helpers'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}

  const fields = post.fields
  const imageUrl = getImageUrl(fields.ogImage ?? fields.featuredImage, 1200, 630)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  return {
    title: fields.seoTitle ?? fields.title,
    description: fields.seoDescription ?? (typeof fields.excerpt === 'string' ? fields.excerpt : ''),
    alternates: {
      canonical: `${siteUrl}/blog/${slug}`,
    },
    openGraph: {
      title: fields.seoTitle ?? fields.title,
      description: fields.seoDescription ?? (typeof fields.excerpt === 'string' ? fields.excerpt : ''),
      images: [{ url: imageUrl, width: 1200, height: 630 }],
      type: 'article',
      publishedTime: fields.publishedDate,
      authors: [typeof fields.author?.fields.name === 'string' ? fields.author.fields.name : 'FinanceFlare'],
    },
    twitter: {
      card: 'summary_large_image',
      title: fields.seoTitle ?? fields.title,
      description: fields.seoDescription ?? fields.excerpt,
      images: [imageUrl],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const fields = post.fields
  const category = fields.category?.fields
  const author = fields.author
  const readingTime = getReadingTime(fields.content)
  const imageUrl = getImageUrl(fields.featuredImage, 1200, 675)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'
  const postUrl = `${siteUrl}/blog/${slug}`

  const [relatedPosts, trendingPosts] = await Promise.all([
    getRelatedPosts(post.sys.id, category?.slug ?? '', 3),
    getTrendingPosts(5),
  ])

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: fields.title,
    description: typeof fields.excerpt === 'string' ? fields.excerpt : '',
    image: imageUrl,
    datePublished: fields.publishedDate,
    dateModified: post.sys.updatedAt,
    author: {
      '@type': 'Person',
      name: typeof author?.fields.name === 'string' ? author.fields.name : 'FinanceFlare',
    },
    publisher: {
      '@type': 'Organization',
      name: 'FinanceFlare',
      logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
  }

  return (
    <>
      <JsonLd data={schemaData} />
      <div className="pt-16">
        {/* Hero image */}
        <div className="relative w-full aspect-[21/9] max-h-[480px] overflow-hidden">
          <Image
            src={imageUrl}
            alt={fields.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--background)]/80" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Article */}
            <article className="flex-1 min-w-0 max-w-[68ch]">
              {/* Header */}
              <div className="mb-8">
                {category && (
                  <CategoryBadge
                    name={category.name}
                    slug={category.slug}
                    color={category.color}
                    className="mb-4"
                  />
                )}
                <h1
                  className="text-3xl sm:text-4xl font-bold leading-tight mb-5"
                  style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
                >
                  {fields.title}
                </h1>
                <p
                  className="text-lg leading-relaxed mb-6"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {typeof fields.excerpt === 'string' ? fields.excerpt : ''}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
                  <div className="flex items-center gap-3">
                    {author?.fields.avatar ? (
                      <Image
                        src={getImageUrl(author.fields.avatar, 40, 40)}
                        alt={typeof author.fields.name === 'string' ? author.fields.name : ''}
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-black"
                        style={{ background: 'var(--accent)' }}
                      >
                        {typeof author?.fields.name === 'string' ? author.fields.name[0] : 'F'}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {typeof author?.fields.name === 'string' ? author.fields.name : 'FinanceFlare'}
                      </p>
                      <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        <span className="flex items-center gap-1">
                          <Calendar size={11} /> {formatDate(fields.publishedDate)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={11} /> {readingTime} min read
                        </span>
                      </div>
                    </div>
                  </div>
                  <ShareButtons title={fields.title} url={postUrl} />
                </div>
              </div>

              {/* Rich text */}
              <RichTextRenderer content={fields.content} />

              {/* Tags */}
              {fields.tags && fields.tags.length > 0 && (
                <TagList tags={fields.tags} />
              )}

              {/* Author card */}
              {author && <AuthorCard author={author} />}

              {/* Related posts */}
              <RelatedPosts posts={relatedPosts} />
            </article>

            {/* Sidebar */}
            <aside className="hidden lg:block w-80 shrink-0">
              <div className="sticky top-24 space-y-6">
                <TableOfContents content={fields.content} />
                <SidebarAd />
                <TrendingSection posts={trendingPosts} compact />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  )
}
