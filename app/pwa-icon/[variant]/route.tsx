import { ImageResponse } from 'next/og'

// Larger copies of the "MG" tile from app/icon.tsx and app/apple-icon.tsx for
// the web app manifest: Android looks for 192px (launcher) and 512px (splash)
// icons, plus a maskable one it can crop into its adaptive-icon shapes.
const variants = {
  'icon-192': { size: 192, maskable: false },
  'icon-512': { size: 512, maskable: false },
  'maskable-512': { size: 512, maskable: true },
} as const

type Variant = keyof typeof variants

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(variants).map((variant) => ({ variant }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ variant: string }> }) {
  const { variant } = await params
  const { size, maskable } = variants[variant as Variant]

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#c63b32',
          // Maskable icons are full-bleed: the launcher applies its own shape.
          borderRadius: maskable ? 0 : size * 0.2,
        }}
      >
        <span
          style={{
            // Same proportions as the 180px Apple icon; smaller when maskable so
            // the lettering stays inside the central 80% safe zone.
            fontSize: size * (maskable ? 0.4 : 0.533),
            fontWeight: 700,
            color: '#fff',
            letterSpacing: -size * 0.011,
          }}
        >
          MG
        </span>
      </div>
    ),
    { width: size, height: size }
  )
}
