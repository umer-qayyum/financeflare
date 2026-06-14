import { getClient } from './client'
import {
  BlogPost,
  Category,
  Author,
  SiteSettings,
  GetPostsParams,
  GetPostsResult,
} from '@/types/contentful'

export async function getPosts({
  page = 1,
  limit = 9,
  categorySlug,
  tag,
  search,
}: GetPostsParams = {}): Promise<GetPostsResult> {
  const client = getClient()
  const skip = (page - 1) * limit

  const query: Record<string, unknown> = {
    content_type: 'blogPost',
    limit,
    skip,
    order: ['-fields.publishedDate'],
    include: 2,
  }

  if (categorySlug) {
    query['fields.category.sys.contentType.sys.id'] = 'category'
    query['fields.category.fields.slug'] = categorySlug
  }

  if (tag) {
    query['fields.tags[in]'] = tag
  }

  if (search) {
    query['fields.title[match]'] = search
  }

  try {
    const response = await client.getEntries(query)
    return {
      posts: response.items as unknown as BlogPost[],
      total: response.total,
    }
  } catch {
    return { posts: [], total: 0 }
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      'fields.slug': slug,
      limit: 1,
      include: 2,
    })
    if (!response.items.length) return null
    return response.items[0] as unknown as BlogPost
  } catch {
    return null
  }
}

export async function getFeaturedPosts(limit = 3): Promise<BlogPost[]> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      'fields.featured': true,
      order: ['-fields.publishedDate'],
      limit,
      include: 2,
    })
    if (response.items.length < limit) {
      const extra = await client.getEntries({
        content_type: 'blogPost',
        order: ['-fields.publishedDate'],
        limit,
        include: 2,
      })
      return extra.items.slice(0, limit) as unknown as BlogPost[]
    }
    return response.items as unknown as BlogPost[]
  } catch {
    return []
  }
}

export async function getRelatedPosts(
  postId: string,
  categorySlug: string,
  limit = 3
): Promise<BlogPost[]> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      'fields.category.fields.slug': categorySlug,
      'sys.id[ne]': postId,
      order: ['-fields.publishedDate'],
      limit,
      include: 2,
    })
    return response.items as unknown as BlogPost[]
  } catch {
    return []
  }
}

export async function getTrendingPosts(limit = 5): Promise<BlogPost[]> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      order: ['-fields.publishedDate'],
      limit,
      include: 2,
    })
    return response.items as unknown as BlogPost[]
  } catch {
    return []
  }
}

export async function getCategories(): Promise<Category[]> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'category',
      order: ['fields.name'],
      limit: 50,
    })
    return response.items as unknown as Category[]
  } catch {
    return []
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'category',
      'fields.slug': slug,
      limit: 1,
    })
    if (!response.items.length) return null
    return response.items[0] as unknown as Category
  } catch {
    return null
  }
}

export async function getAuthorBySlug(slug: string): Promise<Author | null> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'author',
      'fields.slug': slug,
      limit: 1,
    })
    if (!response.items.length) return null
    return response.items[0] as unknown as Author
  } catch {
    return null
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'siteSettings',
      limit: 1,
      include: 2,
    })
    if (!response.items.length) return null
    return response.items[0] as unknown as SiteSettings
  } catch {
    return null
  }
}

export async function searchPosts(query: string): Promise<BlogPost[]> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      'fields.title[match]': query,
      order: ['-fields.publishedDate'],
      limit: 20,
      include: 2,
    })
    return response.items as unknown as BlogPost[]
  } catch {
    return []
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  const client = getClient()
  try {
    const response = await client.getEntries({
      content_type: 'blogPost',
      select: ['fields.slug'],
      limit: 1000,
    })
    return response.items.map((item) => {
      const fields = item.fields as { slug: string }
      return fields.slug
    })
  } catch {
    return []
  }
}
