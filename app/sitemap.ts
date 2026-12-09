import { getBlogPosts } from 'app/blog/utils'
import { albumPath, listAlbums } from 'app/lib/picture-albums'

export const baseUrl = 'https://codebymic.com'

export default async function sitemap() {
  let posts = getBlogPosts()

  let blogs = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  // Only advertise /blog once something is published there, so an empty index
  // never gets indexed.
  let paths = ['', '/about', '/projects', '/server', '/pictures', '/contact']
  if (posts.length > 0) {
    paths.push('/blog')
  }

  let today = new Date().toISOString().split('T')[0]

  let routes = paths.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: today,
  }))

  // Photo albums are generated from the folders in public/pictures, so new
  // albums show up here without touching this file.
  let albums = listAlbums().map((segments) => ({
    url: `${baseUrl}${albumPath(segments)}`,
    lastModified: today,
  }))

  return [...routes, ...albums, ...blogs]
}
