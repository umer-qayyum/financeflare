import Link from 'next/link'
import { Tag } from 'lucide-react'

interface Props {
  tags: string[]
}

export function TagList({ tags }: Props) {
  if (!tags.length) return null

  return (
    <div className="flex flex-wrap items-center gap-2 mt-8">
      <Tag size={14} style={{ color: 'var(--text-secondary)' }} />
      {tags.map((tag) => (
        <Link
          key={tag}
          href={`/blog?tag=${encodeURIComponent(tag)}`}
          className="px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
        >
          {tag}
        </Link>
      ))}
    </div>
  )
}
