import type { Metadata } from 'next'

import { baseUrl } from 'app/sitemap'

const siteName = 'Michelangelo Granato'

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
    alternates: { canonical: url },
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
