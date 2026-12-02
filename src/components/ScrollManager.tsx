import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/** Location state set when the URL hash is only updated to follow the visitor's scrolling. */
export type ScrollState = { spy?: boolean; scrollTo?: string; service?: string } | null

/**
 * Scrolls to the section named in the URL hash (for example /#contact), or to the top on a
 * page change. Links to a section use a normal hash link: `<Link to="/#services">`, so the
 * address bar always shows where the visitor is (works with both normal and preview routing).
 */
export function ScrollManager() {
  const location = useLocation()
  const navType = useNavigationType()

  useEffect(() => {
    const state = location.state as ScrollState
    // The hash was updated while scrolling: the page is already in the right place.
    if (state?.spy) return
    const target = location.hash ? decodeURIComponent(location.hash.slice(1)) : state?.scrollTo
    if (target) {
      let tries = 0
      let timer = 0
      const attempt = () => {
        const el = document.getElementById(target)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else if (tries++ < 20) {
          timer = window.setTimeout(attempt, 50)
        }
      }
      // Wait a moment so layout changes (like the mobile menu closing) settle first
      timer = window.setTimeout(attempt, 80)
      return () => clearTimeout(timer)
    }
    if (navType !== 'POP') window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.key, location.pathname, location.hash, location.state, navType])

  return null
}
