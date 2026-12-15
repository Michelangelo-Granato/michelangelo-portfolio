"use client"

import { useState } from 'react'

function PauseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 5.5v13L18.5 12 7 5.5Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Full-bleed scrolling stack ticker. The visual track is decorative and
 * aria-hidden; screen readers get a plain list instead. The toggle lets touch
 * and keyboard users stop the motion (hover still pauses it too), and is only
 * shown when the animation actually runs (see .marquee-toggle in global.css).
 */
export function StackMarquee({ items }: Readonly<{ items: string[] }>) {
  const [paused, setPaused] = useState(false)

  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 -rotate-1">
      <ul className="sr-only" aria-label="Tech stack">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="marquee py-3.5" data-paused={paused || undefined} aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {items.map((item) => (
                <span key={`${copy}-${item}`} className="display-xl flex items-center whitespace-nowrap px-6 text-2xl md:text-3xl">
                  {item}
                  <span className="ml-12 text-[var(--pop-sun)]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      {/* Centred by a flex wrapper rather than a translate, since .btn-pop
          sets its own transform on hover/active. */}
      <div className="absolute inset-y-0 right-4 flex items-center md:right-8">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label="Pause scrolling tech stack"
          aria-pressed={paused}
          className="marquee-toggle btn-pop is-plain !p-2"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </div>
  )
}
