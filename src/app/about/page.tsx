import type { Metadata } from 'next'
import Link from 'next/link'
import { TrendingUp, Shield, Zap, Users, ArrowRight } from 'lucide-react'
import { NewsletterSection } from '@/components/home/NewsletterSection'

export const metadata: Metadata = {
  title: 'About FinanceFlare',
  description:
    'Learn about FinanceFlare — your trusted source for finance, crypto, and business insights.',
  alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/about` },
}

const VALUES = [
  {
    icon: <Shield size={22} />,
    title: 'Trusted Information',
    desc: 'Every article is researched and fact-checked by our team of financial experts.',
    color: '#00D4AA',
  },
  {
    icon: <Zap size={22} />,
    title: 'Always Up-to-Date',
    desc: 'We publish daily to keep you ahead of market movements and emerging opportunities.',
    color: '#F59E0B',
  },
  {
    icon: <Users size={22} />,
    title: 'Community-First',
    desc: 'Built for everyday people — not just Wall Street. Finance advice for everyone.',
    color: '#6366F1',
  },
  {
    icon: <TrendingUp size={22} />,
    title: 'Growth Focused',
    desc: 'Our goal is to help you grow your wealth, income, and career with actionable insights.',
    color: '#10B981',
  },
]

const TOPICS = [
  { name: 'Personal Finance', href: '/category/finance', color: '#00D4AA' },
  { name: 'Crypto & Bitcoin', href: '/category/crypto', color: '#F59E0B' },
  { name: 'Online Earning', href: '/category/online-earning', color: '#6366F1' },
  { name: 'Jobs & Career', href: '/category/jobs', color: '#EF4444' },
  { name: 'Business Guides', href: '/category/business', color: '#10B981' },
]

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: 'var(--surface)' }}
      >
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] opacity-10"
          style={{ background: 'var(--accent)' }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 mb-6"
          >
            <TrendingUp size={14} style={{ color: 'var(--accent)' }} />
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
              About Us
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-6"
            style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
          >
            Your Guide to Financial Freedom
          </h1>
          <p className="text-xl leading-relaxed max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            FinanceFlare is a modern financial media publication dedicated to making finance,
            crypto, and business accessible to everyone — from first-time investors to seasoned entrepreneurs.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
              Our Mission
            </p>
            <h2
              className="text-3xl font-bold mb-6"
              style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
            >
              Demystifying Finance for Everyone
            </h2>
            <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              We believe financial knowledge shouldn&apos;t be locked behind paywalls or complicated jargon.
              FinanceFlare was founded with a simple mission: provide expert-level finance content that
              anyone can understand and act on.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: 'var(--text-secondary)' }}>
              From understanding Bitcoin to finding remote jobs, growing a side business, or managing
              personal debt — we cover it all with clarity, depth, and honesty.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-black transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: 'var(--accent)' }}
            >
              Read Our Articles <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className="p-5 rounded-2xl border border-[var(--border)] animate-fade-in-up"
                style={{ background: 'var(--surface)', animationDelay: `${i * 100}ms` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${v.color}20`, color: v.color }}
                >
                  {v.icon}
                </div>
                <h3 className="text-sm font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                  {v.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-16" style={{ background: 'var(--surface)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl font-bold mb-10"
            style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
          >
            What We Cover
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {TOPICS.map((topic) => (
              <Link
                key={topic.name}
                href={topic.href}
                className="px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                style={{
                  background: `${topic.color}15`,
                  color: topic.color,
                  border: `1px solid ${topic.color}30`,
                }}
              >
                {topic.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  )
}
