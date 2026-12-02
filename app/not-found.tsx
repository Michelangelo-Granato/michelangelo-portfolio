import Link from 'next/link'
import type { CSSProperties } from 'react'

export default function NotFound() {
  return (
    <section className="relative flex min-h-[60dvh] flex-col items-start justify-center py-10">
      <span className="sticker bob mb-8" style={{ '--pop': 'var(--pop-tomato)', '--tilt': '-6deg' } as CSSProperties}>
        error 404
      </span>
      <h1 className="display-xl text-[clamp(5rem,22vw,14rem)] text-[var(--ink-strong)]">
        4<span className="inline-block text-[var(--accent-red)] [transform:rotate(-12deg)]">0</span>4
      </h1>
      <p className="mt-4 max-w-[46ch] text-lg leading-8 text-[var(--ink)]">
        This page wandered off. It might have moved, or it never existed in the first place.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-pop" style={{ '--pop': 'var(--pop-sun)' } as CSSProperties}>
          ← Take me home
        </Link>
        <Link href="/projects" className="btn-pop is-plain">
          Browse projects
        </Link>
      </div>
    </section>
  )
}
