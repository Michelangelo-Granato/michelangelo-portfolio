import type { MetadataRoute } from 'next'
import { themeColors } from './lib/theme-colors'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Michelangelo Granato - Portfolio',
    short_name: 'Michelangelo',
    description:
      'Portfolio of Michelangelo Granato, a full-stack developer building clean systems and thoughtful digital products.',
    start_url: '/',
    display: 'browser',
    // Matches --page-bg in global.css (light theme).
    background_color: themeColors.light,
    theme_color: themeColors.light,
    icons: [
      { src: '/icon', sizes: '32x32', type: 'image/png' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
      { src: '/pwa-icon/icon-192', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/pwa-icon/icon-512', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/pwa-icon/maskable-512', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
