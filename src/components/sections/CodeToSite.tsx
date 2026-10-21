import { useEffect, useMemo, useState } from 'react'
import { Check, Search } from 'lucide-react'
import { BrandIcon } from '../icons/BrandIcon'
import { cn } from '../../lib/utils'

// The hero visual: a line of code is typed, and the matching part of a small website appears next to it.
type Tok = [string, 'tag' | 'attr' | 'str' | 'punct' | 'plain']

const LINES: Tok[][] = [
  [['<', 'punct'], ['Website', 'tag']],
  [['  name', 'attr'], ['=', 'punct'], ['"Your Business"', 'str']],
  [['  pages', 'attr'], ['=', 'punct'], ['{["Home", "Contact"]}', 'str']],
  [['  responsive', 'attr']],
  [['  seo', 'attr'], ['=', 'punct'], ['"ready"', 'str']],
  [['  adminPanel', 'attr']],
  [['  whatsapp', 'attr']],
  [['/>', 'punct']],
]

const TOK_CLASS: Record<Tok[1], string> = {
  tag: 'text-accent',
  attr: 'text-[#7cc4ff]',
  str: 'text-[#9be38f]',
  punct: 'text-white/45',
  plain: 'text-white/80',
}

const lineText = (l: Tok[]) => l.map((t) => t[0]).join('')
const TOTAL = LINES.reduce((n, l) => n + lineText(l).length, 0)

function usePrefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function CodeToSite({ url = 'yourbusiness.com' }: { url?: string }) {
  const reduced = usePrefersReducedMotion()
  const [typed, setTyped] = useState(reduced ? TOTAL : 0)

  useEffect(() => {
    if (reduced || typed >= TOTAL) return
    // pause briefly at the end of each line so each part of the site appears in turn
    let acc = 0
    let atLineEnd = false
    for (const l of LINES) {
      acc += lineText(l).length
      if (typed === acc) atLineEnd = true
    }
    const t = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 700 : atLineEnd ? 380 : 32)
    return () => clearTimeout(t)
  }, [typed, reduced])

  // how many lines are fully typed
  const done = useMemo(() => {
    let acc = 0
    let count = 0
    for (const l of LINES) {
      acc += lineText(l).length
      if (typed >= acc) count++
    }
    return count
  }, [typed])

  const visibleByLine = useMemo(() => {
    let rest = typed
    return LINES.map((l) => {
      const len = lineText(l).length
      const v = Math.max(0, Math.min(len, rest))
      rest -= len
      return v
    })
  }, [typed])
  const show = (step: number) => done > step

  return (
    <div className="relative mx-auto w-full max-w-[600px]" aria-hidden="true">
      {/* glow */}
      <div className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_60%_40%,var(--glow),transparent_65%)]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1a232c] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
        {/* browser bar */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-white/5 px-3 py-1 text-[0.7rem] text-white/60">
            <span className="size-1.5 shrink-0 rounded-full bg-[#28c840]" />
            <span className="truncate">{url}</span>
          </span>
        </div>

        <div className="grid sm:grid-cols-[1.05fr_1fr]">
          {/* code */}
          <pre className="min-h-[188px] overflow-hidden border-b border-white/10 bg-black/20 px-4 py-4 font-mono text-[0.72rem] leading-[1.7] sm:min-h-[300px] sm:border-b-0 sm:border-r sm:text-[0.76rem]">
            {LINES.map((line, i) => {
              let left = visibleByLine[i]!
              const caretHere = typed < TOTAL && i === done
              return (
                <div key={i} className="flex">
                  <span className="mr-3 w-4 shrink-0 select-none text-right text-white/25">{i + 1}</span>
                  <span className="whitespace-pre">
                    {line.map(([text, kind], k) => {
                      const part = text.slice(0, Math.max(0, left))
                      left -= text.length
                      return (
                        <span key={k} className={TOK_CLASS[kind]}>
                          {part}
                        </span>
                      )
                    })}
                    {caretHere && <span className="type-caret ml-px inline-block h-[1.05em] w-[2px] translate-y-[0.2em] bg-accent" />}
                  </span>
                </div>
              )
            })}
          </pre>

          {/* the site being built */}
          <div className="relative min-h-[230px] overflow-hidden bg-[#f4f6f8] p-3 pb-14 text-[#222d38] sm:min-h-[300px]">
            <div className={cn('transition-all duration-500', show(0) ? 'opacity-100' : 'opacity-0')}>
              {/* nav */}
              <div className={cn('flex items-center justify-between rounded-lg bg-white px-2.5 py-2 shadow-sm transition-all duration-500', show(1) ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0')}>
                <span className="flex items-center gap-1.5 text-[0.62rem] font-extrabold">
                  <span className="size-3 rounded-full bg-[#ff8e01]" />
                  Your Business
                </span>
                <span className={cn('flex gap-2 text-[0.52rem] font-semibold text-[#5b6570] transition-opacity duration-500', show(2) ? 'opacity-100' : 'opacity-0')}>
                  <span>Home</span>
                  <span>Contact</span>
                </span>
              </div>

              {/* hero */}
              <div className={cn('mt-2.5 rounded-lg bg-[#222d38] p-3 text-white transition-all duration-500', show(3) ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')}>
                <p className="text-[0.78rem] font-extrabold leading-tight">Grow your business online</p>
                <p className="mt-1 text-[0.52rem] text-white/70">Fast, mobile-friendly and easy to update.</p>
                <span className="mt-2 inline-block rounded-md bg-[#ff8e01] px-2 py-1 text-[0.52rem] font-bold text-[#1a232c]">Get started</span>
              </div>

              {/* google result */}
              <div className={cn('mt-2.5 flex items-start gap-2 rounded-lg bg-white p-2 shadow-sm transition-all duration-500', show(4) ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')}>
                <Search className="mt-0.5 size-3 shrink-0 text-[#5b6570]" />
                <span className="min-w-0">
                  <span className="block truncate text-[0.55rem] font-bold text-[#1f6fb2]">Your Business | Best in your city</span>
                  <span className="block truncate text-[0.5rem] text-[#5b6570]">Found on Google with the right title and description</span>
                </span>
              </div>

              {/* admin panel */}
              <div className={cn('mt-2.5 grid grid-cols-3 gap-1.5 transition-all duration-500', show(5) ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')}>
                {['Projects', 'Orders', 'Messages'].map((label, i) => (
                  <span key={label} className="rounded-md bg-white p-1.5 shadow-sm">
                    <span className="block text-[0.7rem] font-extrabold">{[12, 48, 7][i]}</span>
                    <span className="block text-[0.48rem] text-[#5b6570]">{label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* whatsapp bubble */}
            <span
              className={cn(
                'absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-all duration-500',
                show(6) ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
              )}
            >
              <BrandIcon name="whatsapp" className="size-4" />
            </span>

            {/* live badge */}
            <span
              className={cn(
                'absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-[#157a3d] px-2 py-1 text-[0.55rem] font-bold text-white shadow transition-all duration-500',
                show(7) ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
              )}
            >
              <Check className="size-3" /> Live
            </span>
          </div>
        </div>
      </div>

      {/* phone, to show it is responsive */}
      <div
        className={cn(
          'absolute -bottom-6 -left-3 hidden w-[92px] rounded-[1.1rem] border-[3px] border-[#334150] bg-[#f4f6f8] p-1.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.7)] transition-all duration-700 sm:block',
          show(3) ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        )}
      >
        <span className="mx-auto mb-1 block h-1 w-6 rounded-full bg-[#334150]" />
        <span className="block rounded bg-white px-1 py-0.5 text-[0.4rem] font-extrabold text-[#222d38]">Your Business</span>
        <span className="mt-1 block rounded bg-[#222d38] p-1.5">
          <span className="block h-1 w-10 rounded bg-white/90" />
          <span className="mt-1 block h-1 w-7 rounded bg-white/50" />
          <span className="mt-1.5 block h-1.5 w-6 rounded bg-[#ff8e01]" />
        </span>
        <span className="mt-1 grid grid-cols-2 gap-1">
          <span className="h-5 rounded bg-white" />
          <span className="h-5 rounded bg-white" />
        </span>
      </div>
    </div>
  )
}
