import type { Metadata } from 'next'

import { getBlogPosts } from 'app/blog/utils'
import { baseUrl } from 'app/sitemap'

export const siteName = 'Michelangelo Granato'
export const siteDescription =
  'Portfolio of Michelangelo Granato, a full-stack developer building clean systems and thoughtful digital products.'

/**
 * `<link rel="alternate" type="application/rss+xml">` entries for
 * `alternates.types`. Only advertised once a post is published, mirroring how
 * the sitemap hides /blog while it's empty. Pages that set their own
 * `alternates` must include this too, because Next replaces the layout's
 * `alternates` object rather than merging it.
 */
export function feedAlternateTypes(): NonNullable<Metadata['alternates']>['types'] {
  if (getBlogPosts().length === 0) {
    return undefined
  }

  return { 'application/rss+xml': [{ url: `${baseUrl}/rss`, title: siteName }] }
}

/**
 * Metadata for a top-level page. Next replaces (rather than merges) nested
 * objects like `openGraph`, so a page that only set `title` would keep the
 * site-wide Open Graph title and image. This builds the full set so tabs,
 * search results and link previews all name the page being shared.
 */
export function pageMetadata({
  title,
  description,
  path,
}: Readonly<{ title: string; description: string; path: string }>): Metadata {
  const url = `${baseUrl}${path}`
  const fullTitle = `${title} | ${siteName}`
  const image = `${baseUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    alternates: { canonical: url, types: feedAlternateTypes() },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName,
      locale: 'en_US',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  }
}
