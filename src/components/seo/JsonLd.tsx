interface Props {
  data: Record<string, unknown>
}

// Rendered only in Server Components — safe to use dangerouslySetInnerHTML here
export function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      suppressHydrationWarning
    />
  )
}
