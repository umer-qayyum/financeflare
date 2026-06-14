import { Document } from '@contentful/rich-text-types'

export interface AssetFile {
  url: string
  details: {
    size: number
    image?: { width: number; height: number }
  }
  fileName: string
  contentType: string
}

export interface Asset {
  sys: { id: string }
  fields: {
    title: string
    description?: string
    file: AssetFile
  }
}

export interface AuthorFields {
  name: string
  slug: string
  bio?: string
  avatar?: Asset
  twitterHandle?: string
}

export interface CategoryFields {
  name: string
  slug: string
  description?: string
  color?: string
  icon?: string
}

export interface BlogPostFields {
  title: string
  slug: string
  excerpt: string
  content: Document
  featuredImage: Asset
  category: Entry<CategoryFields>
  tags?: string[]
  author: Entry<AuthorFields>
  featured?: boolean
  seoTitle?: string
  seoDescription?: string
  ogImage?: Asset
  publishedDate: string
}

export interface SiteSettingsFields {
  siteName: string
  tagline: string
  aboutText?: string
  footerText?: string
  socialTwitter?: string
  socialFacebook?: string
  socialLinkedIn?: string
  featuredPosts?: Entry<BlogPostFields>[]
}

export interface Sys {
  id: string
  createdAt: string
  updatedAt: string
  contentType?: { sys: { id: string } }
}

export interface Entry<T> {
  sys: Sys
  fields: T
}

export type Author = Entry<AuthorFields>
export type Category = Entry<CategoryFields>
export type BlogPost = Entry<BlogPostFields>
export type SiteSettings = Entry<SiteSettingsFields>

export interface PostCardProps {
  title: string
  slug: string
  excerpt: string
  featuredImageUrl: string
  category: { name: string; slug: string; color?: string }
  author: { name: string; avatarUrl?: string }
  publishedDate: string
  readingTime: number
  tags?: string[]
  featured?: boolean
}

export interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath: string
}

export interface GetPostsParams {
  page?: number
  limit?: number
  categorySlug?: string
  tag?: string
  search?: string
}

export interface GetPostsResult {
  posts: BlogPost[]
  total: number
}
