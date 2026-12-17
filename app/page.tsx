import Link from 'next/link'
import type { CSSProperties } from 'react'

import { popStyle } from './components/pop'
import { baseUrl } from './sitemap'
import { feedAlternateTypes } from './lib/page-metadata'

// Set here rather than in the layout so nested pages never inherit it.
export const metadata = { alternates: { canonical: baseUrl, types: feedAlternateTypes() } }

const links = [
  { name: 'About', url: '/about', external: false, description: 'Who I am, where I work, what I care about.' },
  { name: 'Projects', url: '/projects', external: false, description: 'Things I built because I wanted them to exist.' },
  { name: 'Server', url: '/server', external: false, description: 'Live status board for the box in my apartment.' },
  { name: 'Pictures', url: '/pictures', external: false, description: 'Film from a disposable camera and travels.' },
  { name: 'GitHub', url: 'https://github.com/Michelangelo-Granato', external: true, description: 'The code, warts and all.' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/michelangelo-granato', external: true, description: 'The respectable version of me.' },
  { name: 'Watch', url: 'https://watch.codebymic.com', external: true, description: 'My Jellyfin media server.' },
  { name: 'Requests', url: 'https://requests.codebymic.com', external: true, description: 'Ask for a movie or show (Seerr).' },
]

const stack = ['Next.js', 'TypeScript', '.NET', 'MongoDB', 'Kafka', 'Docker', 'Prometheus', 'Grafana', 'Jellyfin', 'Tailwind']

function Arrow({ external }: Readonly<{ external: boolean }>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      style={{ transform: external ? undefined : 'rotate(45deg)' }}
    >
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Page() {
  return (
    <div className="space-y-16 md:space-y-24">
      {/* Hero */}
      <section className="relative grid items-center gap-12 pt-4 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
        <div className="relative">
          <p className="rise label mb-6 flex items-center gap-2" style={{ '--i': 0 } as CSSProperties}>
            <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[var(--outline)] bg-[var(--pop-mint)]" />
            Toronto-based full-stack developer
          </p>
          <h1
            className="rise display-xl text-[clamp(3.2rem,9vw,7.25rem)] text-[var(--ink-strong)]"
            style={{ '--i': 1 } as CSSProperties}
          >
            I build <span className="marker">things</span>, then keep them{' '}
            <span className="marker" style={{ '--marker': 'var(--pop-mint)' } as CSSProperties}>
              running
            </span>
            .
          </h1>
          <p
            className="rise mt-8 max-w-[56ch] text-lg leading-8 text-[var(--ink)]"
            style={{ '--i': 2 } as CSSProperties}
          >
            Hi <span className="wave">👋</span> I&apos;m Mic. By day I ship product in Next.js, TypeScript, .NET and
            distributed systems. By night a home server streams the media, fills the requests, and publishes its own
            metrics to this site.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ '--i': 3 } as CSSProperties}>
            <Link href="/projects" className="btn-pop" style={{ '--pop': 'var(--pop-tomato)' } as CSSProperties}>
              See what I&apos;ve built
              <Arrow external={false} />
            </Link>
            <Link href="/server" className="btn-pop" style={{ '--pop': 'var(--pop-sun)' } as CSSProperties}>
              Peek at the server
            </Link>
            <Link href="/contact" className="btn-pop is-plain">
              Say hello
            </Link>
          </div>
        </div>

        {/* Sticker collage */}
        <div className="rise relative mx-auto w-full max-w-md" style={{ '--i': 2 } as CSSProperties}>
          <div className="pop-card overflow-hidden p-6 md:p-7" data-pop style={popStyle(1)}>
            <div className="flex items-start justify-between gap-4">
              <span className="label !text-[var(--on-pop)] opacity-80">currently</span>
              <svg className="spin-slow" width="54" height="54" viewBox="0 0 100 100" aria-hidden>
                <path
                  d="M50 4 58 30 84 16 70 42 96 50 70 58 84 84 58 70 50 96 42 70 16 84 30 58 4 50 30 42 16 16 42 30Z"
                  fill="var(--pop-sun)"
                  stroke="var(--outline)"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="display-xl mt-4 text-4xl md:text-[2.75rem]">
              Software Developer II at Dayforce
            </p>
            <p className="mt-4 text-[15px] font-medium leading-6">
              Scalable product engineering, measured design decisions, and the occasional 3-days-to-minutes query fix.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-5">
            <div className="pop-card p-5" data-pop style={popStyle(3, { '--tilt': '1.4deg', transform: 'rotate(1.4deg)' } as CSSProperties)}>
              <span className="label !text-[var(--on-pop)] opacity-80">mode</span>
              <p className="font-display mt-2 text-lg font-bold leading-tight">Practical &amp; opinionated</p>
            </div>
            <div className="pop-card p-5" data-pop style={popStyle(4, { transform: 'rotate(-1.6deg)' } as CSSProperties)}>
              <span className="label !text-[var(--on-pop)] opacity-80">based in</span>
              <p className="font-display mt-2 text-lg font-bold leading-tight">Toronto, ON 🍁</p>
            </div>
          </div>

          <span className="sticker bob absolute -left-4 -top-5 md:-left-8" style={{ '--pop': 'var(--pop-tomato)', '--tilt': '-8deg' } as CSSProperties}>
            ★ hire-able
          </span>
          <span className="sticker bob absolute -right-3 top-[44%]" style={{ '--pop': 'var(--pop-lilac)', '--tilt': '7deg', '--i': 1 } as CSSProperties}>
            uptime nerd
          </span>
        </div>
      </section>

      {/* Stack marquee: full-bleed */}
      <div className="relative left-1/2 w-screen -translate-x-1/2 -rotate-1">
        <div className="marquee py-3.5" aria-label={`Stack: ${stack.join(', ')}`}>
          <div className="marquee-track" aria-hidden>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {stack.map((item) => (
                  <span key={`${copy}-${item}`} className="display-xl flex items-center whitespace-nowrap px-6 text-2xl md:text-3xl">
                    {item}
                    <span className="ml-12 text-[var(--pop-sun)]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Link bento */}
      <section className="space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label mb-3">pick a door</p>
            <h2 className="display-xl text-5xl text-[var(--ink-strong)] md:text-6xl">Start anywhere.</h2>
          </div>
          <p className="max-w-sm text-[15px] leading-6 text-[var(--ink-soft)]">
            Every card goes somewhere real. The ones with the diagonal arrow leave this site.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link, index) => {
            // Two wide cards per row on large screens: rows of 2+1+1, 2+1+1, 2+2.
            const feature = index === 0 || index === 3 || index >= 6
            return (
              <Link
                key={link.name}
                href={link.url}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                data-pop
                className={`pop-card group flex min-h-[11rem] flex-col justify-between p-6 ${feature ? 'lg:col-span-2' : ''}`}
                style={popStyle(index)}
              >
                <div className="flex items-start justify-between">
                  <span className="label !text-[var(--on-pop)] opacity-80">
                    {String(index + 1).padStart(2, '0')} · {link.external ? 'off-site' : 'on-site'}
                  </span>
                  <span className="icon-bubble">
                    <Arrow external={link.external} />
                  </span>
                </div>
                <div>
                  <h3 className={`display-xl ${feature ? 'text-5xl' : 'text-4xl'}`}>{link.name}</h3>
                  <p className="mt-2 max-w-[38ch] text-[15px] font-medium leading-6 opacity-85">{link.description}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
