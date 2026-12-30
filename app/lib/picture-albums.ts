import fs from 'fs'
import path from 'path'

export const picturesRoot = path.join(process.cwd(), 'public', 'pictures')

export const imagePattern = /\.(jpe?g|png|webp|gif)$/i

/**
 * Every album under public/pictures, as path segments (e.g. ['malawi', 'disposable']).
 * A folder counts as an album when it holds photos or a sub-album that does;
 * empty folders are skipped. Hidden folders are ignored.
 */
export function listAlbums(dir: string = picturesRoot, parents: string[] = []): string[][] {
  let entries: fs.Dirent[]
  try {
    // Albums are only listed at build time, so nothing here needs tracing into
    // the function bundles; without the hints Turbopack traces the whole project.
    entries = fs.readdirSync(/*turbopackIgnore: true*/ dir, { withFileTypes: true })
  } catch {
    return []
  }

  const albums: string[][] = []
  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue
    const segments = [...parents, entry.name]
    const childDir = path.join(/*turbopackIgnore: true*/ dir, entry.name)
    const nested = listAlbums(childDir, segments)
    let hasImages = false
    try {
      hasImages = fs.readdirSync(/*turbopackIgnore: true*/ childDir).some((f) => imagePattern.test(f))
    } catch {
      // unreadable folder: treat as having no photos
    }
    if (hasImages || nested.length > 0) albums.push(segments, ...nested)
  }
  return albums
}

/** Public URL path for an album, with each segment URL-encoded. */
export function albumPath(segments: string[]): string {
  return `/pictures/${segments.map(encodeURIComponent).join('/')}`
}
