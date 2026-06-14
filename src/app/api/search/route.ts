import { NextRequest, NextResponse } from 'next/server'
import { searchPosts } from '@/lib/contentful/queries'
import { getImageUrl, getReadingTime } from '@/lib/contentful/helpers'

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? ''

  if (!q.trim()) {
    return NextResponse.json({ posts: [], total: 0 })
  }

  try {
    const posts = await searchPosts(q.trim())

    const simplified = posts.map((post) => {
      const fields = post.fields
      const category = fields.category?.fields
      const author = fields.author?.fields

      return {
        id: post.sys.id,
        title: fields.title,
        slug: fields.slug,
        excerpt: fields.excerpt,
        featuredImageUrl: getImageUrl(fields.featuredImage, 400, 225),
        category: {
          name: category?.name ?? 'General',
          slug: category?.slug ?? '',
          color: category?.color,
        },
        author: { name: author?.name ?? 'FinanceFlare' },
        publishedDate: fields.publishedDate,
        readingTime: getReadingTime(fields.content),
      }
    })

    return NextResponse.json({ posts: simplified, total: simplified.length })
  } catch {
    return NextResponse.json({ posts: [], total: 0 }, { status: 500 })
  }
}
