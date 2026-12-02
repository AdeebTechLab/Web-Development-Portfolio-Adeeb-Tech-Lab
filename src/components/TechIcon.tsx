import {
  siAngular, siBlogger, siBootstrap, siCloudflare, siCloudinary, siCpanel, siCss, siDjango, siDocker, siElementor, siExpress,
  siFigma, siFirebase, siFramer, siGit, siGithub, siGoogleanalytics, siGooglesearchconsole, siGraphql, siGreensock, siHostinger,
  siHtml5, siJavascript, siJquery, siLaravel, siMongodb, siMui, siMysql, siNetlify, siNextdotjs, siNodedotjs, siNpm, siPhp,
  siPostgresql, siPostman, siPrisma, siPython, siReact, siRedux, siSass, siShopify, siStripe, siSupabase, siSvelte,
  siTailwindcss, siThreedotjs, siTypescript, siVercel, siVite, siVuedotjs, siWebflow, siWix, siWoocommerce, siWordpress,
} from 'simple-icons'
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Database, ShoppingCart, type LucideIcon } from 'lucide-react'
import { cn } from '../lib/utils'

type SI = { path: string; hex: string; title: string }

/** Technology logos an admin can choose. Add more from the simple-icons package if needed. */
export const TECH_ICONS: Record<string, SI> = {
  html5: siHtml5, css: siCss, javascript: siJavascript, typescript: siTypescript, react: siReact, nextjs: siNextdotjs,
  vuejs: siVuedotjs, angular: siAngular, svelte: siSvelte, tailwindcss: siTailwindcss, bootstrap: siBootstrap, sass: siSass,
  mui: siMui, jquery: siJquery, redux: siRedux, threejs: siThreedotjs, greensock: siGreensock, framer: siFramer, vite: siVite,
  nodejs: siNodedotjs, express: siExpress, php: siPhp, laravel: siLaravel, python: siPython, django: siDjango,
  firebase: siFirebase, supabase: siSupabase, mongodb: siMongodb, mysql: siMysql, postgresql: siPostgresql, prisma: siPrisma,
  graphql: siGraphql, wordpress: siWordpress, woocommerce: siWoocommerce, shopify: siShopify, elementor: siElementor,
  webflow: siWebflow, wix: siWix, blogger: siBlogger, stripe: siStripe, figma: siFigma, git: siGit, github: siGithub,
  postman: siPostman, npm: siNpm, docker: siDocker, vercel: siVercel, netlify: siNetlify, cloudinary: siCloudinary,
  cloudflare: siCloudflare, hostinger: siHostinger, cpanel: siCpanel, googleanalytics: siGoogleanalytics,
  googlesearchconsole: siGooglesearchconsole,
}

/** Very dark brand colours (Next.js, Express…) would disappear on the dark theme, so those use the text colour. */
function readable(hex: string) {
  const n = parseInt(hex, 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const lum = 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
  return lum > 0.1 ? `#${hex}` : 'currentColor'
}

/**
 * Some official logos are full wordmarks (the word "MySQL" under a thin outline dolphin,
 * "WOO COMMERCE"), which turn into an unreadable smudge at icon size. These use a clear,
 * bold symbol in the brand colour instead; the technology's name is always shown beside it.
 */
const SYMBOL_ICONS: Record<string, { Icon: LucideIcon; hex: string }> = {
  mysql: { Icon: Database, hex: '4479A1' },
  woocommerce: { Icon: ShoppingCart, hex: '96588A' },
}

/** Cropped view boxes, measured once per icon (see `fit`). */
const fittedBoxes = new Map<string, { box: string; ratio: number }>()

/**
 * A technology logo.
 * - `color` draws it in the brand colour.
 * - `hoverBrand` switches to the brand colour when a parent with the `group` class is hovered.
 * - `fit` crops the drawing to the logo's own shape, so every logo fills the same height instead
 *   of some shrinking inside a 24×24 box. Give it a height (e.g. `h-5`); the width follows the logo.
 */
export function TechIcon({
  icon,
  name,
  className = 'size-6',
  color = false,
  fit = false,
  hoverBrand = false,
}: {
  icon: string
  name: string
  className?: string
  color?: boolean
  fit?: boolean
  hoverBrand?: boolean
}) {
  const symbol = SYMBOL_ICONS[icon]
  const si = symbol ? undefined : TECH_ICONS[icon]
  const pathRef = useRef<SVGPathElement>(null)
  const [, remeasured] = useState(0)
  const fitted = fit ? fittedBoxes.get(icon) : undefined

  useLayoutEffect(() => {
    if (!fit || !si || fittedBoxes.has(icon) || !pathRef.current) return
    try {
      const b = pathRef.current.getBBox()
      if (!b.width || !b.height) return
      const pad = 0.4
      fittedBoxes.set(icon, { box: `${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad * 2}`, ratio: (b.width + pad * 2) / (b.height + pad * 2) })
      remeasured((n) => n + 1)
    } catch {
      /* getBBox can fail in old browsers: keep the square box */
    }
  }, [fit, si, icon])

  if (symbol) {
    const { Icon, hex } = symbol
    return (
      <Icon
        className={cn(fit ? 'aspect-square' : '', className, hoverBrand && 'group-hover:text-[var(--brand)]')}
        style={{ '--brand': readable(hex), ...(color ? { color: readable(hex) } : null) } as CSSProperties}
        strokeWidth={2.25}
        aria-hidden="true"
      />
    )
  }
  if (!si) {
    const initials = name
      .replace(/[^A-Za-z0-9 ]/g, ' ')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join('')
    return (
      <span className={cn('grid place-items-center rounded-md border border-current text-[0.6rem] font-extrabold', className)} aria-hidden="true">
        {initials || '?'}
      </span>
    )
  }
  return (
    <svg
      viewBox={fitted?.box ?? '0 0 24 24'}
      className={cn(className, hoverBrand && 'group-hover:fill-[var(--brand)]')}
      fill={color ? readable(si.hex) : 'currentColor'}
      style={{ '--brand': readable(si.hex), ...(fit ? { aspectRatio: String(fitted?.ratio ?? 1) } : null) } as CSSProperties}
      aria-hidden="true"
    >
      <path ref={pathRef} d={si.path} />
    </svg>
  )
}
