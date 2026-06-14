import Link from 'next/link'
import {
  TrendingUp,
  Bitcoin,
  DollarSign,
  Briefcase,
  Globe,
  ArrowRight,
} from 'lucide-react'
import { Category } from '@/types/contentful'

const ICON_MAP: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={22} />,
  Bitcoin: <Bitcoin size={22} />,
  DollarSign: <DollarSign size={22} />,
  Briefcase: <Briefcase size={22} />,
  Globe: <Globe size={22} />,
}

const DEFAULT_COLORS = [
  '#00D4AA',
  '#F59E0B',
  '#6366F1',
  '#EF4444',
  '#10B981',
]

interface Props {
  categories: Category[]
}

export function CategoriesSection({ categories }: Props) {
  const cats = categories.slice(0, 5)

  return (
    <section className="py-16" style={{ background: 'var(--surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--accent)' }}>
              Browse by Topic
            </p>
            <h2
              className="text-2xl font-bold"
              style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-playfair)' }}
            >
              Explore Categories
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium hover:gap-2.5 transition-all"
            style={{ color: 'var(--accent)' }}
          >
            All articles <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {cats.map((cat, i) => {
            const fields = cat.fields
            const color = fields.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]
            const icon = ICON_MAP[fields.icon ?? ''] ?? <Globe size={22} />

            return (
              <Link
                key={cat.sys.id}
                href={`/category/${fields.slug}`}
                className="group flex flex-col items-center p-6 rounded-2xl border border-[var(--border)] text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-fade-in-up"
                style={{
                  background: 'var(--surface-raised)',
                  animationDelay: `${i * 80}ms`,
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${color}20`, color }}
                >
                  {icon}
                </div>
                <h3
                  className="text-sm font-semibold mb-1 transition-colors"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {fields.name}
                </h3>
                {fields.description && typeof fields.description === 'string' && (
                  <p
                    className="text-xs leading-relaxed line-clamp-2"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {fields.description}
                  </p>
                )}
                <div
                  className="mt-3 text-xs font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color }}
                >
                  Explore →
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
