import type { CSSProperties } from 'react'

const links = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/michelangelo-granato/', pop: 'var(--pop-sky)' },
  { name: 'GitHub', href: 'https://github.com/michelangelo-granato', pop: 'var(--pop-lilac)' },
  { name: 'Email', href: 'mailto:michelangelo.granato.1@gmail.com', pop: 'var(--pop-mint)' },
  { name: 'View source', href: 'https://github.com/michelangelo-granato/michelangelo-portfolio', pop: 'var(--pop-bubblegum)' },
]

export default function Footer() {
  return (
    <footer className="mt-20 w-full">
      <div
        className="pop-card relative overflow-hidden px-6 py-10 md:px-10 md:py-14"
        data-pop
        style={{ '--pop': 'var(--pop-sun)' } as CSSProperties}
      >
        <svg
          className="spin-slow pointer-events-none absolute -right-16 -top-16 h-56 w-56 opacity-90 md:h-72 md:w-72"
          viewBox="0 0 100 100"
          aria-hidden
        >
          <path
            d="M50 4 58 30 84 16 70 42 96 50 70 58 84 84 58 70 50 96 42 70 16 84 30 58 4 50 30 42 16 16 42 30Z"
            fill="var(--pop-tomato)"
            stroke="var(--outline)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative">
          <p className="label !text-[var(--on-pop)] opacity-80">the end of the page, not the conversation</p>
          <h2 className="display-xl mt-4 max-w-2xl text-5xl md:text-7xl">Let&apos;s keep in touch.</h2>
          <p className="mt-5 max-w-xl text-[15px] font-medium leading-6">
            Full-stack work, photography, experiments, and notes from the things I build.
          </p>

          <ul className="mt-8 flex flex-wrap gap-3">
            {links.map((link) => {
              const external = link.href.startsWith('http')
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="btn-pop"
                    style={{ '--pop': link.pop } as CSSProperties}
                  >
                    {link.name}
                    {external && <span aria-hidden>↗</span>}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mt-10 flex flex-col gap-2 border-t-2 border-dashed border-[var(--on-pop)] pt-5 font-[family-name:var(--font-geist-mono)] text-xs uppercase tracking-[0.14em] md:flex-row md:justify-between">
            <span>Toronto, Ontario · {new Date().getFullYear()}</span>
            <span>Built with Next.js, Tailwind, and too much coffee</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
