"use client"

import Image, { getImageProps } from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

type ImageItem = { id: number; title: string; src: string; date?: string }

const SWIPE_MIN_PX = 50

// Shared by the lightbox <Image> and the neighbour preloads, so both resolve
// to the same optimized URL and the preloaded file is the one shown later.
const LIGHTBOX_IMAGE = { width: 1600, height: 900, sizes: '90vw' } as const

// The open lightbox has its own history entry, marked with the index of the
// photo it was opened on, so the browser's Back button closes it.
function lightboxEntry(): number | null {
  const marker = window.history.state?.lightbox
  return typeof marker === 'number' ? marker : null
}

// Side buttons would sit on top of the photo on upright phones and tablets, so
// there they move to the bottom corners and the photo is kept short enough to
// clear them. Placed with offsets because .btn-pop animates its own transform.
const STEP_BUTTON =
  'btn-pop absolute top-1/2 z-10 -mt-6 !px-4 text-xl max-lg:portrait:top-auto max-lg:portrait:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-lg:portrait:mt-0'

function isZoomed() {
  return typeof window !== 'undefined' && !!window.visualViewport && window.visualViewport.scale > 1
}

export default function LightboxGallery({ images }: { images: ImageItem[] }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])
  // The thumbnail that opened the lightbox, so focus can go back to it on close.
  const openerRef = useRef(0)
  // Where a one-finger touch started, for swipe navigation, and whether the
  // last gesture was a swipe so its trailing click doesn't close the dialog.
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  // Set while waiting for the history step that closes the lightbox, so a
  // second close can't go back twice and leave the album.
  const closing = useRef(false)
  // Whether the page is pinch-zoomed. While zoomed, one-finger drags pan the
  // photo instead of swiping, so swipe tracking and the touch-action limit are off.
  const [zoomed, setZoomed] = useState(false)

  const multiple = images.length > 1

  const show = useCallback((i: number) => {
    openerRef.current = i
    setIndex(i)
    setOpen(true)
  }, [])

  const openAt = useCallback(
    (i: number) => {
      window.history.pushState({ lightbox: i }, '')
      show(i)
    },
    [show]
  )

  // Closing steps back over the lightbox's history entry; the popstate
  // listener below then hides it, the same way the Back button does.
  const close = useCallback(() => {
    if (closing.current) return
    if (lightboxEntry() === null) {
      setOpen(false)
      return
    }
    closing.current = true
    window.history.back()
  }, [])

  // Follow the history: Back closes the lightbox, and Forward or a reload on
  // its entry opens it again.
  useEffect(() => {
    const sync = () => {
      closing.current = false
      const entry = lightboxEntry()
      if (entry !== null && entry < images.length) show(entry)
      else setOpen(false)
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [images.length, show])

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length])

  const onPointerDown = (e: React.PointerEvent) => {
    swiped.current = false
    if (isZoomed()) {
      swipeStart.current = null
      return
    }
    // Only one-finger touches that start off the buttons count; a second
    // finger means a pinch, and the buttons handle their own taps.
    const onButton = (e.target as Element).closest('button')
    swipeStart.current =
      multiple && e.pointerType === 'touch' && e.isPrimary && !onButton ? { x: e.clientX, y: e.clientY } : null
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipeStart.current
    swipeStart.current = null
    if (!start || !e.isPrimary) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    // Mostly-horizontal and long enough to be deliberate; taps and vertical drags are ignored.
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return
    swiped.current = true
    if (dx < 0) next()
    else prev()
  }

  const cancelSwipe = () => {
    swipeStart.current = null
  }

  // Warm the cache for the photos either side of the open one, so stepping
  // with the arrows or a swipe shows the next frame straight away.
  useEffect(() => {
    if (!open || !multiple) return
    const before = (index - 1 + images.length) % images.length
    const after = (index + 1) % images.length
    // In a two-photo album both neighbours are the same photo.
    const neighbours = before === after ? [after] : [before, after]
    for (const i of neighbours) {
      const { props } = getImageProps({ ...LIGHTBOX_IMAGE, src: images[i].src, alt: '' })
      const img = new window.Image()
      // sizes and srcset before src, so the browser picks the same candidate
      // the lightbox will request instead of fetching the fallback src.
      if (props.sizes) img.sizes = props.sizes
      if (props.srcSet) img.srcset = props.srcSet
      img.src = props.src
    }
  }, [open, index, images, multiple])

  useEffect(() => {
    const viewport = window.visualViewport
    if (!open || !viewport) return
    const update = () => setZoomed(isZoomed())
    update()
    viewport.addEventListener('resize', update)
    return () => viewport.removeEventListener('resize', update)
  }, [open])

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
          className={`fixed inset-0 z-[55] flex items-center justify-center overscroll-contain bg-[#1b1325]/90 backdrop-blur-sm ${zoomed ? '' : '[touch-action:pan-y_pinch-zoom]'}`}
          onClick={() => {
            if (swiped.current) {
              swiped.current = false
              return
            }
            close()
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={cancelSwipe}
        >
          {multiple && (
            <button
              type="button"
              className={`${STEP_BUTTON} left-4`} style={{ '--pop': 'var(--pop-sun)' } as React.CSSProperties}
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
              {...LIGHTBOX_IMAGE}
              className="max-h-[85vh] max-w-[88vw] max-lg:portrait:max-h-[calc(100dvh-11rem-2*env(safe-area-inset-bottom))] rounded-[14px] border-2 border-[#fff4e4] object-contain shadow-[8px_8px_0_#fff4e4]"
            />
          </div>

          {multiple && (
            <button
              type="button"
              className={`${STEP_BUTTON} right-4`} style={{ '--pop': 'var(--pop-sun)' } as React.CSSProperties}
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
