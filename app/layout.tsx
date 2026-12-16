import './global.css'
import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Navbar } from './components/nav'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Footer from './components/footer'
import { baseUrl } from './sitemap'
import { ThemeProvider } from 'next-themes'
import { Bricolage_Grotesque } from 'next/font/google'
import { ThemeColorSync } from './components/theme-color-sync'
import { themeColors } from './lib/theme-colors'
import { feedAlternateTypes, siteDescription } from './lib/page-metadata'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

// Tint the mobile browser toolbar to match --page-bg in global.css.
// ThemeColorSync keeps these in step with the nav's manual theme toggle.
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: themeColors.light },
    { media: '(prefers-color-scheme: dark)', color: themeColors.dark },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Michelangelo Granato - Portfolio',
    template: '%s | Michelangelo Granato',
  },
  description: siteDescription,
  alternates: { types: feedAlternateTypes() },
  openGraph: {
    title: 'Michelangelo Granato - Portfolio',
    description: 'Full-stack development, selected projects, photography, and writing by Michelangelo Granato.',
    url: baseUrl,
    siteName: 'Michelangelo Granato',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${baseUrl}/og?title=${encodeURIComponent('Michelangelo Granato')}`,
        width: 1200,
        height: 630,
        alt: 'Michelangelo Granato - Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Michelangelo Granato - Portfolio',
    description: 'Full-stack development, selected projects, photography, and writing by Michelangelo Granato.',
    images: [`${baseUrl}/og?title=${encodeURIComponent('Michelangelo Granato')}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const cx = (...classes) => classes.filter(Boolean).join(' ')

interface LayoutProps {
  children: React.ReactNode
}
const Layout: React.FC<LayoutProps> = ({
  children,
}) => {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cx(
        'bg-transparent text-[var(--ink)]',
        GeistSans.variable,
        GeistMono.variable,
        bricolage.variable
      )}
    >
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ThemeColorSync />
          <a
            href="#content"
            className="btn-pop sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]"
            style={{ '--pop': 'var(--pop-sun)' } as React.CSSProperties}
          >
            Skip to content
          </a>
          <Navbar />
          <main id="content" className="min-w-0 [overflow-x:clip] px-4 pt-36 sm:pt-28 md:px-6 md:pt-32">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
              {children}
            </div>
          </main>
          {/* Kept outside <main> so the <footer> is exposed as the contentinfo
              landmark. pt-10 stands in for the gap-10 it used to sit in. */}
          <div className="min-w-0 px-4 pb-10 pt-10 md:px-6">
            <div className="mx-auto w-full max-w-6xl">
              <Footer />
            </div>
          </div>
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  )
}

export default Layout;