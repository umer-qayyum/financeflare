import React from 'react'
import {
  documentToReactComponents,
  Options,
} from '@contentful/rich-text-react-renderer'
import { BLOCKS, INLINES, Document, Node } from '@contentful/rich-text-types'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { InContentAd } from '@/components/ads/InContentAd'
import { slugify } from '@/lib/contentful/helpers'

interface Props {
  content: Document
}

function getNodeText(node: Node): string {
  if ('value' in node && typeof node.value === 'string') return node.value
  if ('content' in node && Array.isArray(node.content)) {
    return node.content.map(getNodeText).join('')
  }
  return ''
}

export function RichTextRenderer({ content }: Props) {
  let paragraphCount = 0

  const options: Options = {
    renderNode: {
      [BLOCKS.HEADING_2]: (node, children) => {
        const text = getNodeText(node)
        const id = slugify(text)
        return (
          <h2 id={id} className="prose-custom" style={{ scrollMarginTop: '5rem' }}>
            {children}
          </h2>
        )
      },
      [BLOCKS.HEADING_3]: (node, children) => {
        const text = getNodeText(node)
        const id = slugify(text)
        return (
          <h3 id={id} style={{ scrollMarginTop: '5rem' }}>
            {children}
          </h3>
        )
      },
      [BLOCKS.HEADING_4]: (_, children) => (
        <h4 className="text-base font-bold mt-6 mb-3" style={{ color: 'var(--text-primary)' }}>
          {children}
        </h4>
      ),
      [BLOCKS.PARAGRAPH]: (_, children) => {
        paragraphCount++
        const showAd = paragraphCount === 3

        return (
          <>
            <p>{children}</p>
            {showAd && <InContentAd />}
          </>
        )
      },
      [BLOCKS.QUOTE]: (_, children) => (
        <blockquote>{children}</blockquote>
      ),
      [BLOCKS.UL_LIST]: (_, children) => (
        <ul className="list-disc">{children}</ul>
      ),
      [BLOCKS.OL_LIST]: (_, children) => (
        <ol className="list-decimal">{children}</ol>
      ),
      [BLOCKS.LIST_ITEM]: (_, children) => (
        <li>{children}</li>
      ),
      [BLOCKS.HR]: () => <hr />,
      [BLOCKS.EMBEDDED_ASSET]: (node) => {
        const asset = node.data?.target
        if (!asset?.fields?.file) return null
        const { url, details, title } = asset.fields.file
        const imageUrl = url.startsWith('//') ? `https:${url}` : url
        const width = details?.image?.width ?? 800
        const height = details?.image?.height ?? 450

        return (
          <figure className="my-8">
            <Image
              src={imageUrl}
              alt={asset.fields.title ?? ''}
              width={width}
              height={height}
              className="w-full rounded-xl object-cover"
            />
            {asset.fields.description && (
              <figcaption
                className="text-center text-xs mt-2 italic"
                style={{ color: 'var(--text-secondary)' }}
              >
                {asset.fields.description}
              </figcaption>
            )}
          </figure>
        )
      },
      [INLINES.HYPERLINK]: (node, children) => {
        const href = node.data?.uri ?? '#'
        const isExternal = href.startsWith('http')
        return (
          <a
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity"
            style={{ color: 'var(--accent)' }}
          >
            {children}
            {isExternal && <ExternalLink size={12} />}
          </a>
        )
      },
    },
  }

  return (
    <div className="prose-custom max-w-none">
      {documentToReactComponents(content, options)}
    </div>
  )
}
