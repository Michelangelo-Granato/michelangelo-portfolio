import { baseUrl } from 'app/sitemap'
import { getBlogPosts } from 'app/blog/utils'
import { siteDescription, siteName } from 'app/lib/page-metadata'

// Post titles and summaries are free text from frontmatter, so escape them
// before they go into the XML or a stray `&` or `<` breaks the whole feed.
function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  let allBlogs = await getBlogPosts()

  const itemsXml = allBlogs
    .sort((a, b) => {
      if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
        return -1
      }
      return 1
    })
    .map((post) => {
      const url = escapeXml(`${baseUrl}/blog/${post.slug}`)
      return `<item>
          <title>${escapeXml(post.metadata.title || '')}</title>
          <link>${url}</link>
          <guid isPermaLink="true">${url}</guid>
          <description>${escapeXml(post.metadata.summary || '')}</description>
          <pubDate>${new Date(
            post.metadata.publishedAt
          ).toUTCString()}</pubDate>
        </item>`
    })
    .join('\n')

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
        <title>${escapeXml(siteName)}</title>
        <link>${escapeXml(baseUrl)}</link>
        <description>${escapeXml(siteDescription)}</description>
        ${itemsXml}
    </channel>
  </rss>`

  return new Response(rssFeed, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}
