'use client'

import { useTheme } from 'next-themes'
import { useEffect } from 'react'

import { themeColors } from 'app/lib/theme-colors'

/**
 * The server renders one theme-color tag per OS colour scheme, which is right
 * until a visitor overrides the theme with the nav toggle. Point every tag at
 * the resolved theme's colour so the browser toolbar follows the toggle.
 */
export function ThemeColorSync() {
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    if (resolvedTheme !== 'light' && resolvedTheme !== 'dark') return
    const color = themeColors[resolvedTheme]
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute('content', color))
  }, [resolvedTheme])

  return null
}
