import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import { PageHeader } from '../components/page-header'
import { pageMetadata } from 'app/lib/page-metadata'

export const metadata = pageMetadata({
  title: 'Pictures',
  description: 'A collection of memories from my travels.',
  path: '/pictures',
})

const albums = [
  {
    title: 'Malawi',
    href: '/pictures/malawi/disposable',
    cover: '/pictures/malawi/disposable/000094800009.webp',
    description: 'Shot on a Fujifilm QuickSnap.',
  },
]

export default function Page() {
  return (
    <div className="space-y-16 md:space-y-24">
      <PageHeader
        label="photography"
        title={
          <>
            <span className="marker" style={{ '--marker': 'var(--pop-mint)' } as CSSProperties}>Pictures</span>
          </>
        }
        pop="var(--pop-mint)"
        sticker="film, mostly"
      >
        A collection of memories from my travels.
      </PageHeader>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
        {albums.map((album, index) => (
          <Link
            key={album.href}
            href={album.href}
            className="pop-card group block bg-[var(--surface-2)] p-3 pb-6"
            style={{ '--tilt': index % 2 ? '1.5deg' : '-1.5deg', transform: `rotate(${index % 2 ? 1 : -1}deg)` } as CSSProperties}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border-2 border-[var(--outline)]">
              <Image
                src={album.cover}
                alt={`Cover photo of the ${album.title} album`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                // The first cover is above the fold on every screen size and is
                // usually the LCP element; the others stay lazy.
                preload={index === 0}
                fetchPriority={index === 0 ? 'high' : undefined}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-2 pt-5">
              <h2 className="display-xl text-3xl text-[var(--ink-strong)]">{album.title}</h2>
              <p className="mt-1 text-sm text-[var(--ink-soft)]">{album.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
