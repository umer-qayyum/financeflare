import Image from 'next/image'
import { X } from 'lucide-react'
import { Author } from '@/types/contentful'
import { getImageUrl } from '@/lib/contentful/helpers'

interface Props {
  author: Author
}

export function AuthorCard({ author }: Props) {
  const fields = author.fields
  const name = typeof fields.name === 'string' ? fields.name : ''
  const bio = typeof fields.bio === 'string' ? fields.bio : ''
  const twitterHandle = typeof fields.twitterHandle === 'string' ? fields.twitterHandle : ''

  return (
    <div
      className="flex flex-col sm:flex-row gap-5 p-6 rounded-2xl border border-[var(--border)] mt-10"
      style={{ background: 'var(--surface)' }}
    >
      {fields.avatar ? (
        <Image
          src={getImageUrl(fields.avatar, 80, 80)}
          alt={name}
          width={80}
          height={80}
          className="rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black text-black flex-shrink-0"
          style={{ background: 'var(--accent)' }}
        >
          {name[0] ?? 'F'}
        </div>
      )}

      <div className="flex-1">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>
              Written by
            </p>
            <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              {name}
            </h3>
          </div>
          {twitterHandle && (
            <a
              href={`https://twitter.com/${twitterHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on Twitter`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
            >
              <X size={12} />@{twitterHandle}
            </a>
          )}
        </div>
        {bio && (
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {bio}
          </p>
        )}
      </div>
    </div>
  )
}
