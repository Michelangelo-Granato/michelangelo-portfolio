import Link from 'next/link'

import { formatDate, getBlogPosts } from 'app/blog/utils'
import { popStyle } from './pop'

export function BlogPosts() {
  const allBlogs = [...getBlogPosts()].sort((a, b) => {
    if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
      return -1
    }
    return 1
  })

  if (allBlogs.length === 0) {
    return (
      <div className="pop-card max-w-2xl p-7">
        <span className="sticker mb-5" style={popStyle(4)}>
          ✎ drafting
        </span>
        <p className="display-xl text-3xl text-[var(--ink-strong)]">Nothing published yet.</p>
        <p className="mt-3 leading-7 text-[var(--ink)]">
          I am writing up the homelab telemetry pipeline first. Until then, the{' '}
          <Link href="/server" className="font-semibold underline decoration-2 underline-offset-4">
            server dashboard
          </Link>{' '}
          and{' '}
          <Link href="/projects" className="font-semibold underline decoration-2 underline-offset-4">
            projects
          </Link>{' '}
          pages are the best look at what I have been building.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {allBlogs.map((post, index) => (
        <Link
          key={post.slug}
          className="pop-card group flex flex-col gap-3 p-5 md:flex-row md:items-center md:gap-6 md:p-6"
          href={`/blog/${post.slug}`}
        >
          <span className="chip w-fit shrink-0 tabular-nums" style={popStyle(index)}>
            {formatDate(post.metadata.publishedAt, false)}
          </span>
          <span className="font-display flex-1 text-xl font-bold tracking-tight text-[var(--ink-strong)] md:text-2xl">
            {post.metadata.title}
          </span>
          <span aria-hidden className="hidden text-2xl transition-transform duration-300 group-hover:translate-x-1 md:block">
            →
          </span>
        </Link>
      ))}
    </div>
  )
}
