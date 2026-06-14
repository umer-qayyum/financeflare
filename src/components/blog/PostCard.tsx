import Image from 'next/image'
import Link from 'next/link'
import { Clock, Calendar } from 'lucide-react'
import { CategoryBadge } from '@/components/common/CategoryBadge'
import { formatDate } from '@/lib/contentful/helpers'
import { cn } from '@/lib/utils/cn'
import { PostCardProps } from '@/types/contentful'

interface Props extends PostCardProps {
  variant?: 'default' | 'horizontal'
  priority?: boolean
}

export function PostCard({
  title,
  slug,
  excerpt,
  featuredImageUrl,
  category,
  author,
  publishedDate,
  readingTime,
  variant = 'default',
  priority = false,
}: Props) {
  if (variant === 'horizontal') {
    return (
      <Link
        href={`/blog/${slug}`}
        className="flex gap-4 group items-start hover:bg-[var(--surface)] rounded-xl p-3 -mx-3 transition-all duration-200"
      >
        <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden">
          <Image
            src={featuredImageUrl}
            alt={title}
            width={80}
            height={80}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex-1 min-w-0">
          <CategoryBadge
            name={category.name}
            slug={category.slug}
            color={category.color}
            size="sm"
            className="mb-1.5"
          />
          <h4 className="text-sm font-semibold line-clamp-2 text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-tight">
            {title}
          </h4>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="flex items-center gap-1 text-[11px] text-[var(--text-secondary)]">
              <Clock size={11} />
              {readingTime} min
            </span>
            <span className="flex items-center gap-1 text-[11px] text-[var(--text-secondary)]">
              <Calendar size={11} />
              {formatDate(publishedDate)}
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <article
      className={cn(
        'group flex flex-col rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]',
        'hover:shadow-xl hover:border-[var(--accent)]/30 hover:-translate-y-1 transition-all duration-300'
      )}
    >
      <Link href={`/blog/${slug}`} className="relative block aspect-[16/9] overflow-hidden">
        <Image
          src={featuredImageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      <div className="flex flex-col flex-1 p-5">
        <div className="mb-3">
          <CategoryBadge
            name={category.name}
            slug={category.slug}
            color={category.color}
          />
        </div>

        <Link href={`/blog/${slug}`} className="flex-1">
          <h3 className="text-lg font-bold leading-snug mb-2 line-clamp-2 text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
            {title}
          </h3>
          <p className="text-sm leading-relaxed line-clamp-3 text-[var(--text-secondary)]">
            {excerpt}
          </p>
        </Link>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--border)]">
          <div className="flex items-center gap-2.5">
            {author.avatarUrl ? (
              <Image
                src={author.avatarUrl}
                alt={author.name}
                width={28}
                height={28}
                className="rounded-full object-cover"
              />
            ) : (
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-black"
                style={{ background: 'var(--accent)' }}
              >
                {author.name[0]}
              </div>
            )}
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {author.name}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {readingTime} min
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(publishedDate)}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
