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

type RGB = [number, number, number]
const toRgb = (hex: string): RGB => {
  const n = parseInt(hex, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const toHex = (c: RGB) => `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`
const luminance = (c: RGB) => {
  const [r, g, b] = c.map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: RGB, b: RGB) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi! + 0.05) / (lo! + 0.05)
}

/** The chip colour behind the logos in each theme (--surface in index.css). */
const DARK_SURFACE = toRgb('2b3743')
const LIGHT_SURFACE = toRgb('ffffff')
const MIN_CONTRAST = 2.5

/**
 * The brand colour, nudged just enough to stay visible on `surface`: blended toward `towards`
 * (white on the dark theme, black on the light one) until it reaches MIN_CONTRAST, so the hue
 * is kept. Black and grey logos (Next.js, Express, GitHub…) have no hue to keep and use the text colour.
 */
function shade(hex: string, surface: RGB, towards: RGB) {
  const c = toRgb(hex)
  if (contrast(c, surface) >= MIN_CONTRAST) return `#${hex}`
  if ((Math.max(...c) - Math.min(...c)) / 255 < 0.2) return 'currentColor'
  for (let k = 0.05; k < 1; k += 0.05) {
    const mixed = c.map((v, i) => Math.round(v + (towards[i]! - v) * k)) as RGB
    if (contrast(mixed, surface) >= MIN_CONTRAST) return toHex(mixed)
  }
  return 'currentColor'
}

/** CSS variables read by the `.tech-brand` class in index.css, one shade per theme. */
function brandVars(hex: string, keepLight = false) {
  return {
    '--brand-on-dark': shade(hex, DARK_SURFACE, [255, 255, 255]),
    '--brand-on-light': keepLight ? `#${hex}` : shade(hex, LIGHT_SURFACE, [0, 0, 0]),
  } as CSSProperties
}

/**
 * Logos whose official artwork has dark details that simple-icons cuts out (the letters of
 * JavaScript's yellow square). A shape in that colour is drawn behind the logo so the letters
 * stay readable on the light theme too, and the brand colour itself is kept as is.
 */
const BACKINGS: Record<string, string> = {
  javascript: '#000000',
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
 * - `color` draws it in the brand colour, with a readable shade for each theme.
 * - `fit` crops the drawing to the logo's own shape, so every logo fills the same height instead
 *   of some shrinking inside a 24×24 box. Give it a height (e.g. `h-5`); the width follows the logo.
 */
export function TechIcon({
  icon,
  name,
  className = 'size-6',
  color = false,
  fit = false,
}: {
  icon: string
  name: string
  className?: string
  color?: boolean
  fit?: boolean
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
        className={cn(fit ? 'aspect-square' : '', className, color && 'tech-brand')}
        style={color ? brandVars(hex) : undefined}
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
  const backing = color ? BACKINGS[icon] : undefined
  return (
    <svg
      viewBox={fitted?.box ?? '0 0 24 24'}
      className={cn(className, color && 'tech-brand')}
      fill="currentColor"
      style={{ ...(color ? brandVars(si.hex, !!backing) : null), ...(fit ? { aspectRatio: String(fitted?.ratio ?? 1) } : null) }}
      aria-hidden="true"
    >
      {backing && <rect x="1" y="1" width="22" height="22" fill={backing} />}
      <path ref={pathRef} d={si.path} />
    </svg>
  )
}
