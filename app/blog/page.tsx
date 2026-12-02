import type { CSSProperties } from 'react'

import { BlogPosts } from 'app/components/posts'
import { PageHeader } from 'app/components/page-header'

export const metadata = {
  title: 'Blog',
  description: 'Read my blog.',
}

export default function Page() {
  return (
    <section className="space-y-14">
      <PageHeader
        label="writing"
        title={
          <>
            Notes &amp; <span className="marker" style={{ '--marker': 'var(--pop-lilac)' } as CSSProperties}>write-ups</span>
          </>
        }
        pop="var(--pop-lilac)"
      />
      <BlogPosts />
    </section>
  )
}
