import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router'

/** Home page sections, in page order. Their ids are used in links like /#services. */
export const HOME_SECTIONS = ['services', 'work', 'tech', 'process', 'clients', 'about', 'faq', 'contact'] as const

/** How far below the top of the window a section counts as "current" (sticky header + a little). */
const OFFSET = 140

/**
 * Keeps the URL hash in step with the section the visitor is reading, so the address bar
 * shows /#process while they read the process section. Updates replace the history entry
 * (no extra Back steps) and are marked so ScrollManager does not scroll again.
 */
export function useSectionSpy() {
  const navigate = useNavigate()
  const location = useLocation()
  const hashRef = useRef(location.hash)
  hashRef.current = location.hash

  useEffect(() => {
    let timer = 0
    const update = () => {
      let current = ''
      for (const id of HOME_SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= OFFSET) current = id
      }
      // At the very bottom the last section may never reach the top: treat it as current.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) {
        const last = [...HOME_SECTIONS].reverse().find((id) => document.getElementById(id))
        if (last) current = last
      }
      const hash = current ? `#${current}` : ''
      if (hash !== hashRef.current) {
        navigate({ pathname: '/', search: '', hash }, { replace: true, state: { spy: true }, preventScrollReset: true })
      }
    }
    // Wait until scrolling stops, so a smooth scroll to a section does not rewrite the URL on the way.
    const onScroll = () => {
      clearTimeout(timer)
      timer = window.setTimeout(update, 150)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(timer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [navigate])
}
