import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

import { isExternal } from 'app/lib/links'

type SmartLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'target' | 'rel'> & { href: string }

/**
 * Opens http(s) links in a new tab; keeps site paths in the current tab with
 * client-side navigation, and leaves mailto:/tel: links as plain anchors.
 */
export function SmartLink({ href, ...rest }: Readonly<SmartLinkProps>) {
  if (isExternal(href)) {
    return <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />
  }
  if (href.startsWith('/')) {
    return <Link href={href} {...rest} />
  }
  return <a href={href} {...rest} />
}
