import { Document, BLOCKS, INLINES } from '@contentful/rich-text-types'
import { Asset } from '@/types/contentful'

export function getImageUrl(
  asset: Asset | undefined,
  width?: number,
  height?: number,
  quality = 80
): string {
  if (!asset?.fields?.file?.url) return '/placeholder.jpg'
  const url = asset.fields.file.url.startsWith('//')
    ? `https:${asset.fields.file.url}`
    : asset.fields.file.url
  const params = new URLSearchParams()
  if (width) params.set('w', String(width))
  if (height) params.set('h', String(height))
  params.set('fit', 'fill')
  params.set('q', String(quality))
  return `${url}?${params.toString()}`
}

function countWordsInDocument(doc: Document): number {
  let count = 0

  function traverse(node: unknown): void {
    if (!node || typeof node !== 'object') return
    const n = node as Record<string, unknown>

    if (n.nodeType === 'text' && typeof n.value === 'string') {
      count += n.value.trim().split(/\s+/).filter(Boolean).length
    }
    if (Array.isArray(n.content)) {
      n.content.forEach(traverse)
    }
  }

  traverse(doc)
  return count
}

export function getReadingTime(content: Document): number {
  const words = countWordsInDocument(content)
  return Math.max(1, Math.ceil(words / 200))
}

export function formatDate(dateString: string): string {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).replace(/\s+\S*$/, '') + '…'
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function extractHeadingsFromDocument(doc: Document): { id: string; text: string; level: number }[] {
  const headings: { id: string; text: string; level: number }[] = []

  function getTextFromNode(node: unknown): string {
    if (!node || typeof node !== 'object') return ''
    const n = node as Record<string, unknown>
    if (n.nodeType === 'text' && typeof n.value === 'string') return n.value
    if (Array.isArray(n.content)) return n.content.map(getTextFromNode).join('')
    return ''
  }

  function traverse(node: unknown): void {
    if (!node || typeof node !== 'object') return
    const n = node as Record<string, unknown>
    if (
      n.nodeType === BLOCKS.HEADING_2 ||
      n.nodeType === BLOCKS.HEADING_3
    ) {
      const text = getTextFromNode(n)
      const level = n.nodeType === BLOCKS.HEADING_2 ? 2 : 3
      headings.push({ id: slugify(text), text, level })
    }
    if (Array.isArray(n.content)) n.content.forEach(traverse)
  }

  traverse(doc)
  return headings
}
