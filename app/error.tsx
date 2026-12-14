'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import type { CSSProperties } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section className="relative flex min-h-[60dvh] flex-col items-start justify-center py-10">
      <span className="sticker bob mb-8" style={{ '--pop': 'var(--pop-tomato)', '--tilt': '-6deg' } as CSSProperties}>
        something broke
      </span>
      <h1 className="display-xl text-[clamp(2.5rem,10vw,6rem)] text-[var(--ink-strong)]">Well, that didn&apos;t work.</h1>
      <p className="mt-4 max-w-[46ch] text-lg leading-8 text-[var(--ink)]">
        Something went wrong while loading this page. Trying again often fixes it.
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-xs text-[var(--ink)]">Error ID: {error.digest}</p>
      ) : null}
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={() => reset()} className="btn-pop" style={{ '--pop': 'var(--pop-sun)' } as CSSProperties}>
          Try again
        </button>
        <Link href="/" className="btn-pop is-plain">
          ← Take me home
        </Link>
      </div>
    </section>
  )
}
