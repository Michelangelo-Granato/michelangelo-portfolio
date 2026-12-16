import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { formatDate, getBlogPosts } from 'app/blog/utils'
import { baseUrl } from 'app/sitemap'
import { feedAlternateTypes } from 'app/lib/page-metadata'

function absoluteImageUrl(post) {
  let { image, title } = post.metadata
  if (!image) {
    return `${baseUrl}/og?title=${encodeURIComponent(title)}`
  }
  if (/^https?:\/\//.test(image)) {
    return image
  }
  return `${baseUrl}${image.startsWith('/') ? '' : '/'}${image}`
}

export async function generateStaticParams() {
  let posts = getBlogPosts()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  let { slug } = await params
  let post = getBlogPosts().find((post) => post.slug === slug)
  if (!post) {
    return
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
  } = post.metadata
  let ogImage = absoluteImageUrl(post)

  return {
    title,
    description,
    alternates: { canonical: `${baseUrl}/blog/${post.slug}`, types: feedAlternateTypes() },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      url: `${baseUrl}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  let { slug } = await params
  let post = getBlogPosts().find((post) => post.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <section>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: absoluteImageUrl(post),
            url: `${baseUrl}/blog/${post.slug}`,
            author: {
              '@type': 'Person',
              name: 'Michelangelo Granato',
              url: baseUrl,
            },
          }),
        }}
      />
      <Link href="/blog" className="btn-pop is-plain is-small mb-10">
        ← All posts
      </Link>
      <h1 className="display-xl max-w-3xl text-5xl text-[var(--ink-strong)] md:text-6xl">
        {post.metadata.title}
      </h1>
      <p className="label mb-10 mt-5">{formatDate(post.metadata.publishedAt)}</p>
      <article className="prose max-w-[68ch] text-[17px] leading-8">
        <CustomMDX source={post.content} />
      </article>
    </section>
  )
}
