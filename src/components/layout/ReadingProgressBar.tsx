'use client'

import { usePathname } from 'next/navigation'
import { useReadingProgress } from '@/hooks/useReadingProgress'

export function ReadingProgressBar() {
  const pathname = usePathname()
  const progress = useReadingProgress()

  if (!pathname.startsWith('/blog/')) return null

  return (
    <div
      className="fixed top-0 left-0 z-[9999] h-[3px] transition-all duration-100"
      style={{
        width: `${progress}%`,
        background: 'var(--accent)',
        boxShadow: '0 0 8px var(--accent)',
      }}
      aria-hidden="true"
    />
  )
}
