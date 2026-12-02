import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { useWhatsApp } from '../hooks/useWhatsApp'
import { cn } from '../lib/utils'
import { BrandIcon } from './icons/BrandIcon'
import { usePageWhatsAppMessage } from './layout/WhatsAppContext'

/**
 * Floating WhatsApp button shown on every public page. It sits in the page margin (see
 * .container-x) so it does not cover content, and hides while the contact section, which has
 * its own WhatsApp card and form, is on screen.
 */
export function WhatsAppButton() {
  const pageMessage = usePageWhatsAppMessage()
  const wa = useWhatsApp()
  const { pathname } = useLocation()
  const [contactVisible, setContactVisible] = useState(false)

  useEffect(() => {
    const contact = document.getElementById('contact')
    if (!contact || typeof IntersectionObserver === 'undefined') {
      setContactVisible(false)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setContactVisible(!!entry?.isIntersecting), { threshold: 0.15 })
    observer.observe(contact)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <a
      href={wa.link(pageMessage ?? undefined)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      aria-hidden={contactVisible || undefined}
      tabIndex={contactVisible ? -1 : undefined}
      className={cn(
        'group fixed bottom-3 right-3 z-50 flex items-center gap-3 transition-[opacity,transform] duration-300 sm:bottom-4 sm:right-4',
        contactVisible && 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink opacity-0 shadow-[var(--shadow)] transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
        Chat on WhatsApp
      </span>
      <span className="relative grid size-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_24px_-8px_rgba(37,211,102,0.65)] transition-transform duration-200 group-hover:scale-105">
        <span className="wa-ring absolute inset-0 rounded-full bg-whatsapp [animation-iteration-count:3]" aria-hidden="true" />
        <BrandIcon name="whatsapp" className="relative size-6" />
      </span>
    </a>
  )
}
