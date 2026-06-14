'use client'

import { Sun, Moon } from 'lucide-react'
import { useDarkMode } from '@/hooks/useDarkMode'
import { cn } from '@/lib/utils/cn'

interface Props {
  className?: string
}

export function DarkModeToggle({ className }: Props) {
  const { isDark, toggle, mounted } = useDarkMode()

  if (!mounted) {
    return (
      <div className={cn('w-9 h-9 rounded-full skeleton', className)} aria-hidden />
    )
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={cn(
        'w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200',
        'border border-[var(--border)] hover:border-[var(--accent)]',
        'hover:bg-[var(--surface-raised)] text-[var(--text-secondary)] hover:text-[var(--accent)]',
        className
      )}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  )
}
