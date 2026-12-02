import type { CSSProperties, ReactNode } from 'react'

type Props = Readonly<{
  label: string
  title: ReactNode
  children?: ReactNode
  /** Fill for the sticker in the corner. */
  pop?: string
  sticker?: string
}>

export function PageHeader({ label, title, children, pop = 'var(--pop-sun)', sticker }: Props) {
  return (
    <section className="relative pt-4">
      <p className="rise label mb-5 flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[var(--outline)]"
          style={{ background: pop }}
        />
        {label}
      </p>
      <h1
        className="rise display-xl max-w-4xl text-[clamp(3rem,8vw,6rem)] text-[var(--ink-strong)]"
        style={{ '--i': 1 } as CSSProperties}
      >
        {title}
      </h1>
      {children && (
        <div
          className="rise mt-6 max-w-[58ch] text-lg leading-8 text-[var(--ink)]"
          style={{ '--i': 2 } as CSSProperties}
        >
          {children}
        </div>
      )}
      {sticker && (
        <span
          className="sticker bob absolute right-2 top-2 hidden md:inline-flex"
          style={{ '--pop': pop, '--tilt': '6deg' } as CSSProperties}
        >
          {sticker}
        </span>
      )}
    </section>
  )
}
