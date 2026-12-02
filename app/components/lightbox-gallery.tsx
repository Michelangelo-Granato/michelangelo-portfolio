"use client"

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'

type ImageItem = { id: number; title: string; src: string; date?: string }

export default function LightboxGallery({ images }: { images: ImageItem[] }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const openAt = useCallback((i: number) => {
    setIndex(i)
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  const prev = useCallback(() => setIndex((i) => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setIndex((i) => (i + 1) % images.length), [images.length])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close, prev, next])

  return (
    <>
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
        {images.map((img, i) => (
          <button
            key={img.id}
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
        <div role="dialog" aria-modal="true" aria-label={images[index].title} className="fixed inset-0 z-[55] flex items-center justify-center bg-[#1b1325]/90 backdrop-blur-sm" onClick={close}>
          <button
            className="btn-pop absolute left-4 top-1/2 z-10 -mt-6 !px-4 text-xl" style={{ '--pop': 'var(--pop-sun)' } as React.CSSProperties}
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous"
          >
            ←
          </button>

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

          <button
            className="btn-pop absolute right-4 top-1/2 z-10 -mt-6 !px-4 text-xl" style={{ '--pop': 'var(--pop-sun)' } as React.CSSProperties}
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next"
          >
            →
          </button>

          <button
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
