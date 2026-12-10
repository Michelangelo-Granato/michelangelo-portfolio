"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { useEffect, useRef, useState } from 'react'

import { pop } from './pop'

const navItems = [
  { path: '/', name: 'home' },
  { path: '/about', name: 'about' },
  { path: '/projects', name: 'projects' },
  { path: '/server', name: 'server' },
  { path: '/pictures', name: 'pictures' },
  { path: '/contact', name: 'contact' },
]

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const { theme, resolvedTheme, setTheme } = useTheme()
  const current = resolvedTheme || theme
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const isDark = mounted && current === 'dark'
  const listRef = useRef<HTMLUListElement>(null)
  // The right-edge fade hints that more links are off-screen; drop it once
  // the list is scrolled to the end so the last pill isn't faded out.
  const [atEnd, setAtEnd] = useState(false)
  const updateAtEnd = () => {
    const list = listRef.current
    if (list) setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1)
  }
  useEffect(() => {
    updateAtEnd()
    window.addEventListener('resize', updateAtEnd)
    return () => window.removeEventListener('resize', updateAtEnd)
  }, [])

  // On phones the links scroll sideways and start at the left edge, so the
  // active pill for later pages (pictures, contact) would begin off-screen.
  // Centre it by scrolling the list only, never the page.
  useEffect(() => {
    const list = listRef.current
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!list || !active || list.scrollWidth <= list.clientWidth) return

    const listBox = list.getBoundingClientRect()
    const activeBox = active.getBoundingClientRect()
    const offset = activeBox.left - listBox.left - (listBox.width - activeBox.width) / 2
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ left: list.scrollLeft + offset, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [pathname])

  return (
    <nav className="fixed left-0 top-0 z-50 w-full" id="nav">
      <div className="px-3 md:px-6">
        <div className="mx-auto w-full max-w-6xl pt-3 md:pt-4">
          <div className="surface-panel flex flex-col gap-2 rounded-[26px] p-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-2">
              <Link href="/" className="group flex items-center gap-3 rounded-2xl pr-3" aria-label="Michelangelo Granato, home">
                <span
                  className="display-xl flex h-11 w-11 items-center justify-center rounded-[14px] border-2 border-[var(--outline)] text-lg text-[var(--on-pop)] shadow-[2px_2px_0_var(--shadow-color)] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-12 group-hover:scale-110"
                  style={{ background: 'var(--pop-tomato)' }}
                >
                  mg
                </span>
                <span className="hidden flex-col leading-tight lg:flex">
                  <span className="font-display text-[15px] font-bold text-[var(--ink-strong)]">Michelangelo Granato</span>
                  <span className="label text-[10px]">builds &amp; breaks things</span>
                </span>
              </Link>
              <ThemeButton className="sm:hidden" isDark={isDark} mounted={mounted} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
            </div>

            <div className="flex items-center gap-1.5">
              <ul
                ref={listRef}
                onScroll={updateAtEnd}
                className={[
                  '-mx-1 flex flex-1 items-center gap-1 overflow-x-auto px-1 py-1 [scrollbar-width:none]',
                  atEnd ? '' : '[mask-image:linear-gradient(90deg,#000_82%,transparent)] sm:[mask-image:none]',
                ].join(' ')}
              >
                {navItems.map(({ path, name }, index) => {
                  const active = path === '/' ? pathname === path : pathname === path || pathname.startsWith(path + '/')
                  return (
                    <li key={path}>
                      <Link
                        href={path}
                        aria-current={active ? 'page' : undefined}
                        className={[
                          'block whitespace-nowrap rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition-all duration-200',
                          active
                            ? 'border-[var(--outline)] text-[var(--on-pop)] shadow-[2px_2px_0_var(--shadow-color)]'
                            : 'border-transparent text-[var(--ink-soft)] hover:-translate-y-0.5 hover:border-[var(--outline)] hover:text-[var(--ink-strong)]',
                        ].join(' ')}
                        style={active ? { background: pop(index) } : undefined}
                      >
                        {name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <ThemeButton className="hidden sm:inline-flex" isDark={isDark} mounted={mounted} onToggle={() => setTheme(isDark ? 'light' : 'dark')} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

function ThemeButton({
  isDark,
  mounted,
  onToggle,
  className = '',
}: Readonly<{ isDark: boolean; mounted: boolean; onToggle: () => void; className?: string }>) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`btn-pop is-plain !p-2.5 ${className}`}
    >
      <span className="inline-flex transition-transform duration-500 hover:rotate-90">
        {!mounted || !isDark ? <MoonIcon /> : <SunIcon />}
      </span>
    </button>
  )
}
