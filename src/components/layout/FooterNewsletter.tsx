'use client'

import { Mail } from 'lucide-react'

export function FooterNewsletter() {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
      <input
        type="email"
        placeholder="your@email.com"
        className="w-full px-4 py-2.5 rounded-lg text-sm border border-[var(--border)] bg-[var(--surface-raised)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] transition-colors"
      />
      <button
        type="submit"
        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-black transition-all duration-200 hover:opacity-90 active:scale-95"
        style={{ background: 'var(--accent)' }}
      >
        <Mail size={14} />
        Subscribe
      </button>
    </form>
  )
}
