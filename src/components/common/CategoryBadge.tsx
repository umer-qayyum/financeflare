import Link from 'next/link'
import { cn } from '@/lib/utils/cn'

interface Props {
  name: string
  slug: string
  color?: string
  size?: 'sm' | 'md'
  className?: string
}

export function CategoryBadge({ name, slug, color, size = 'md', className }: Props) {
  const badgeColor = color ?? '#00D4AA'

  return (
    <Link
      href={`/category/${slug}`}
      className={cn(
        'inline-flex items-center rounded-full font-semibold uppercase tracking-wider transition-all duration-200 hover:opacity-80 hover:scale-105',
        size === 'sm' ? 'px-2.5 py-1 text-[10px]' : 'px-3 py-1.5 text-xs',
        className
      )}
      style={{
        backgroundColor: `${badgeColor}20`,
        color: badgeColor,
        border: `1px solid ${badgeColor}40`,
      }}
    >
      {name}
    </Link>
  )
}
