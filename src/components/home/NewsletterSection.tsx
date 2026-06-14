'use client'

import { useState } from 'react'
import { Mail, ArrowRight, CheckCircle } from 'lucide-react'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, var(--surface) 0%, var(--surface-raised) 50%, var(--surface) 100%)' }}
      />
      {/* Accent glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-10"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 mb-6">
          <Mail size={14} style={{ color: 'var(--accent)' }} />
          <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            Newsletter
          </span>
        </div>

        <h2
          className="text-3xl sm:text-4xl font-bold mb-4"
          style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
        >
          Stay Ahead of the Market
        </h2>

        <p className="mb-8 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Get weekly insights on finance, crypto trends, and business opportunities — delivered straight to your inbox.
          No spam, ever.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 p-5 rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 animate-fade-in">
            <CheckCircle style={{ color: 'var(--accent)' }} />
            <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              You&apos;re in! Check your inbox for a confirmation.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-5 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] transition-colors text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-black transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-60 whitespace-nowrap"
              style={{ background: 'var(--accent)' }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                  Subscribing…
                </span>
              ) : (
                <>
                  Subscribe Free <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>
        )}

        <p className="mt-5 text-xs" style={{ color: 'var(--text-secondary)', opacity: 0.6 }}>
          Join 10,000+ readers. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}
