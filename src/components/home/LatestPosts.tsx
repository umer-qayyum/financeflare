import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BlogPost } from '@/types/contentful'
import { PostGrid } from '@/components/blog/PostGrid'

interface Props {
  posts: BlogPost[]
}

export function LatestPosts({ posts }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>
            Fresh Content
          </p>
          <h2
            className="text-2xl font-bold"
            style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-playfair)' }}
          >
            Latest Articles
          </h2>
        </div>
        <Link
          href="/blog"
          className="hidden sm:flex items-center gap-1.5 text-sm font-medium hover:gap-2.5 transition-all"
          style={{ color: 'var(--accent)' }}
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>

      <PostGrid posts={posts} />

      <div className="text-center mt-10 sm:hidden">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
        >
          View all articles <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  )
}
