import fs from 'fs'
import path from 'path'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { PageHeader } from '../../components/page-header'
import { pageMetadata } from 'app/lib/page-metadata'
import { albumPath, imagePattern, listAlbums, picturesRoot } from 'app/lib/picture-albums'

type Props = { params: Promise<{ album: string[] }> }

// Albums only change when photos are committed, so render every one at build
// time and 404 anything else without touching the filesystem per request.
export const dynamicParams = false

export function generateStaticParams() {
  return listAlbums().map((album) => ({ album }))
}

function tidyTitle(filename: string) {
  return filename.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function albumTitle(segments: string[]) {
  return segments.map((s) => s.replace(/[-_]/g, ' ')).join(' / ')
}

// Nested albums step back one level to their parent album; top-level albums
// go back to the full list at /pictures.
function BackLink({ segments }: Readonly<{ segments: string[] }>) {
  const parent = segments.slice(0, -1)
  const href = parent.length > 0 ? albumPath(parent) : '/pictures'
  const label = parent.length > 0 ? tidyTitle(parent[parent.length - 1]) : 'All albums'
  return (
    <Link href={href} className="btn-pop is-plain is-small">
      ← {label}
    </Link>
  )
}

// Resolve an album's directory, or null if the URL can't name a real album
// inside public/pictures (empty, dot or separator-bearing segments, or a path
// that escapes the root).
function albumDir(segments: string[]): string | null {
  if (segments.length === 0) return null
  const safe = segments.every(
    (s) => s !== '' && s !== '.' && s !== '..' && !/[\\/\0]/.test(s)
  )
  if (!safe) return null
  // Pages are prerendered, so nothing here needs tracing into the function
  // bundle; without the hint Turbopack traces the whole project.
  const dir = path.resolve(/*turbopackIgnore: true*/ picturesRoot, ...segments)
  if (!dir.startsWith(picturesRoot + path.sep)) return null
  try {
    return fs.statSync(dir).isDirectory() ? dir : null
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props) {
  const segments = (await params)?.album || []
  // Unknown albums are a 404, not an indexable page named after whatever was in the URL.
  if (!albumDir(segments)) notFound()
  // Title-case for the tab; the on-page heading capitalises the same text with CSS.
  const title = albumTitle(segments).replace(/\b\w/g, (c) => c.toUpperCase())

  return pageMetadata({
    title,
    description: `A collection of photos from ${title}.`,
    path: `/pictures/${segments.map(encodeURIComponent).join('/')}`,
  })
}

export default async function Page({ params }: Props) {
  const resolved = await params
  const segments = resolved?.album || []
  const dir = albumDir(segments)
  if (!dir) notFound()

  let entries: fs.Dirent[] = []
  try {
    entries = fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })
  } catch {
    notFound()
  }

  const subdirs = entries.filter((e) => e.isDirectory()).map((d) => d.name).sort().reverse()
  const imageFiles = entries.filter((e) => e.isFile() && imagePattern.test(e.name)).map((f) => f.name).sort().reverse()

  const title = albumTitle(segments)

  // If this folder contains subfolders, show them as album cards (like /pictures)
  if (subdirs.length > 0) {
    const albums = subdirs.map((sub) => {
      const subdirPath = path.join(/*turbopackIgnore: true*/ dir, sub)
      let cover = '/pictures/placeholder.jpg'
      try {
        const subEntries = fs.readdirSync(subdirPath).filter((f) => imagePattern.test(f)).sort().reverse()
        if (subEntries.length > 0) cover = `/pictures/${[...segments, sub].join('/')}/${subEntries[0]}`
      } catch (e) {
        // ignore — use placeholder if no images or can't read
      }

      return {
        title: tidyTitle(sub),
        href: `/pictures/${[...segments, sub].join('/')}`,
        cover,
        description: `${tidyTitle(sub)} — album`,
      }
    })

    return (
      <div className="space-y-12">
        <BackLink segments={segments} />
        <PageHeader label="pictures" title={<span className="capitalize">{title}</span>} pop="var(--pop-mint)">
          Albums inside {title}.
        </PageHeader>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {albums.map((album) => (
            <Link key={album.href} href={album.href} className="pop-card group block bg-[var(--surface-2)] p-3 pb-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border-2 border-[var(--outline)]">
                <Image src={album.cover} alt={`Cover photo of ${album.title}`} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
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

  // Otherwise render the images in this folder
  const pictures = imageFiles.map((file, i) => ({
    id: i + 1,
    title: tidyTitle(file),
    date: '2024',
    src: `/pictures/${segments.join('/')}/${file}`,
  }))

  const LightboxGallery = (await import('../../components/lightbox-gallery')).default

  return (
    <div className="space-y-12">
      <BackLink segments={segments} />
      <PageHeader label={`${pictures.length} photos`} title={<span className="capitalize">{title}</span>} pop="var(--pop-mint)">
        A collection of photos from {title}. Click any one to see it big.
      </PageHeader>

      {/* Wrapped so space-y-12's top margin lands here and not on the lightbox
          overlay, which it would push down even though it is fixed. */}
      <div>
        <LightboxGallery images={pictures} />
      </div>
    </div>
  )
}
