import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Calendar } from 'lucide-react'
import { BlogPost } from '@/types/contentful'
import { CategoryBadge } from '@/components/common/CategoryBadge'
import { getImageUrl, getReadingTime, formatDate } from '@/lib/contentful/helpers'

interface Props {
  post: BlogPost
}

export function HeroSection({ post }: Props) {
  const fields = post.fields
  const category = fields.category?.fields
  const author = fields.author?.fields
  const imageUrl = getImageUrl(fields.featuredImage, 1600, 900, 85)
  const readingTime = getReadingTime(fields.content)

  return (
    <section className="relative min-h-[80vh] flex items-end overflow-hidden">
      {/* Background image */}
      <Image
        src={imageUrl}
        alt={fields.title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

      {/* Animated accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: 'var(--accent)' }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up">
            {category && (
              <CategoryBadge
                name={category.name}
                slug={category.slug}
                color={category.color}
                className="mb-5"
              />
            )}
          </div>

          <h1
            className="animate-fade-in-up animation-delay-100 text-white font-bold leading-tight mb-5"
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(2rem, 5vw, 3.75rem)',
            }}
          >
            {fields.title}
          </h1>

          <p
            className="animate-fade-in-up animation-delay-200 text-white/80 leading-relaxed mb-8"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)', maxWidth: '60ch' }}
          >
            {typeof fields.excerpt === 'string' ? fields.excerpt : ''}
          </p>

          <div className="animate-fade-in-up animation-delay-300 flex flex-wrap items-center gap-6">
            {/* Author */}
            <div className="flex items-center gap-3">
              {author?.avatar ? (
                <Image
                  src={getImageUrl(author.avatar, 40, 40)}
                  alt={author.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover border-2"
                  style={{ borderColor: 'var(--accent)' }}
                />
              ) : (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-black"
                  style={{ background: 'var(--accent)' }}
                >
                  {author?.name?.[0] ?? 'F'}
                </div>
              )}
              <div>
                <p className="text-xs text-white/60 uppercase tracking-wider">Author</p>
                <p className="text-sm font-semibold text-white">{author?.name ?? 'FinanceFlare'}</p>
              </div>
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 text-white/70 text-sm">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {formatDate(fields.publishedDate)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {readingTime} min read
              </span>
            </div>

            {/* CTA */}
            <Link
              href={`/blog/${fields.slug}`}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-black transition-all duration-200 hover:gap-3 hover:shadow-lg hover:shadow-[var(--accent)]/30 active:scale-95"
              style={{ background: 'var(--accent)' }}
            >
              Read Article
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HeroSectionSkeleton() {
  return (
    <section className="relative min-h-[80vh] skeleton">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
    </section>
  )
}
