'use client'

interface AdSlotProps {
  slot: 'header' | 'sidebar' | 'in-content' | 'footer'
  className?: string
}

const DIMENSIONS: Record<AdSlotProps['slot'], string> = {
  header: 'w-full h-[90px]',
  sidebar: 'w-full h-[250px]',
  'in-content': 'w-full h-[280px]',
  footer: 'w-full h-[90px]',
}

export function AdSlot({ slot, className }: AdSlotProps) {
  const isDev = process.env.NODE_ENV === 'development'

  if (isDev) {
    return (
      <div
        className={`${DIMENSIONS[slot]} flex items-center justify-center text-xs font-mono rounded-xl ${className ?? ''}`}
        style={{
          background: 'var(--surface-raised)',
          border: '2px dashed var(--border)',
          color: 'var(--text-secondary)',
        }}
      >
        Ad Slot: {slot}
      </div>
    )
  }

  return (
    <ins
      className={`adsbygoogle block ${className ?? ''}`}
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
      data-ad-slot={slot}
      style={{ display: 'block' }}
    />
  )
}
