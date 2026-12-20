/** True for absolute http(s) URLs, i.e. links that leave this site. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href)
}
