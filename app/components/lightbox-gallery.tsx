"use client"

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

type ImageItem = { id: number; title: string; src: string; date?: string }

export default function LightboxGallery({ images }: { images: ImageItem[] }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  // The thumbnail that opened the lightbox, so focus can go back to it on close.
  const openerRef = useRef(0)

  const multiple = images.length > 1

  const openAt = useCallback((i: number) => {
    openerRef.current = i
    setIndex(i)
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length])

  useEffect(() => {
    if (!open) return

    closeRef.current?.focus()

    // Stop the page behind the overlay from scrolling while it's open.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
      if (multiple && e.key === 'ArrowLeft') prev()
      if (multiple && e.key === 'ArrowRight') next()
      if (e.key === 'Tab') {
        // Keep keyboard focus inside the dialog.
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>('button')
        if (!focusable || focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        const inside = dialogRef.current?.contains(active)
        if (e.shiftKey && (active === first || !inside)) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && (active === last || !inside)) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)

    const opener = openerRef.current
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      thumbRefs.current[opener]?.focus()
    }
  }, [open, close, prev, next, multiple])

  return (
    <>
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
        {images.map((img, i) => (
          <button
            key={img.id}
            ref={(el) => {
              thumbRefs.current[i] = el
            }}
            type="button"
            onClick={() => openAt(i)}
            className="pop-card group block w-full break-inside-avoid bg-[var(--surface-2)] p-2.5 text-left"
            style={{ '--tilt': i % 2 ? '1.2deg' : '-1.2deg' } as React.CSSProperties}
            aria-label={`Open ${img.title}`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] border-2 border-[var(--outline)]">
              <Image src={img.src} alt={img.title} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={images[index].title}
          className="fixed inset-0 z-[55] flex items-center justify-center overscroll-contain bg-[#1b1325]/90 backdrop-blur-sm"
          onClick={close}
        >
          {multiple && (
            <button
              type="button"
              className="btn-pop absolute left-4 top-1/2 z-10 -mt-6 !px-4 text-xl" style={{ '--pop': 'var(--pop-sun)' } as React.CSSProperties}
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Previous photo"
            >
              ←
            </button>
          )}

          <div className="flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[index].src}
              alt={images[index].title}
              width={1600}
              height={900}
              className="max-h-[85vh] max-w-[88vw] rounded-[14px] border-2 border-[#fff4e4] object-contain shadow-[8px_8px_0_#fff4e4]"
              sizes="90vw"
            />
          </div>

          {multiple && (
            <button
              type="button"
              className="btn-pop absolute right-4 top-1/2 z-10 -mt-6 !px-4 text-xl" style={{ '--pop': 'var(--pop-sun)' } as React.CSSProperties}
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Next photo"
            >
              →
            </button>
          )}

          <p
            aria-live="polite"
            className="absolute left-4 top-4 z-10 rounded-full border-2 border-[#fff4e4] bg-[#1b1325] px-3 py-1 font-[family-name:var(--font-geist-mono)] text-xs uppercase tracking-[0.14em] text-[#fff4e4]"
          >
            <span className="sr-only">Photo </span>
            {index + 1} / {images.length}
            <span className="sr-only">: {images[index].title}</span>
          </p>

          <button
            ref={closeRef}
            type="button"
            className="btn-pop is-small absolute right-4 top-4 z-10" style={{ '--pop': 'var(--pop-tomato)' } as React.CSSProperties}
            onClick={(e) => {
              e.stopPropagation()
              close()
            }}
            aria-label="Close"
          >
            Close
          </button>
        </div>
      )}
    </>
  )
}
