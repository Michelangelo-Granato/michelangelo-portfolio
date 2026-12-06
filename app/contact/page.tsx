import type { CSSProperties } from 'react'

import Contact from '../components/contact'
import { PageHeader } from '../components/page-header'
import { pageMetadata } from 'app/lib/page-metadata'

export const metadata = pageMetadata({
  title: 'Contact',
  description: "Product engineering, platform work, homelab nerdery, or photography. Send a note and I'll reply directly.",
  path: '/contact',
})

export default function Page() {
  return (
    <div className="space-y-14 md:space-y-20">
      <PageHeader
        label="contact"
        title={
          <>
            Got a project? Or just want to say{' '}
            <span className="marker" style={{ '--marker': 'var(--pop-tomato)' } as CSSProperties}>
              hello
            </span>
            ?
          </>
        }
        pop="var(--pop-tomato)"
        sticker="replies fast"
      >
        Product engineering, platform work, homelab nerdery, or photography. Send a note and I&apos;ll reply directly.
      </PageHeader>

      <Contact />
    </div>
  )
}
