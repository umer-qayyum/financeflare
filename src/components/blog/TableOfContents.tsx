'use client'

import { useEffect, useState } from 'react'
import { List } from 'lucide-react'
import { Document } from '@contentful/rich-text-types'
import { extractHeadingsFromDocument } from '@/lib/contentful/helpers'
import { cn } from '@/lib/utils/cn'

interface Props {
  content: Document
}

export function TableOfContents({ content }: Props) {
  const headings = extractHeadingsFromDocument(content)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    if (!headings.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -60% 0px' }
    )

    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <div
      className="rounded-2xl border border-[var(--border)] p-5"
      style={{ background: 'var(--surface)' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <List size={15} style={{ color: 'var(--accent)' }} />
        <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
          Table of Contents
        </h3>
      </div>

      <nav>
        <ol className="space-y-1.5">
          {headings.map(({ id, text, level }) => (
            <li key={id} style={{ paddingLeft: level === 3 ? '1rem' : 0 }}>
              <a
                href={`#${id}`}
                className={cn(
                  'flex items-center gap-2 text-sm py-1 rounded-lg transition-all duration-200',
                  activeId === id
                    ? 'font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                )}
                style={activeId === id ? { color: 'var(--accent)' } : {}}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                {activeId === id && (
                  <span className="w-1 h-1 rounded-full shrink-0" style={{ background: 'var(--accent)' }} />
                )}
                {text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  )
}
