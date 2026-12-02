import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollControls() {
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? Math.min(100, Math.round((window.scrollY / scrollable) * 100)) : 0)
      setShowTop(window.scrollY > 420)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1 bg-transparent" role="progressbar" aria-label="Page scroll progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <div className="h-full bg-accent transition-[width] duration-100 motion-reduce:transition-none" style={{ width: `${progress}%` }} />
      </div>
      {showTop && (
        // Stacked above the WhatsApp button, in the right-hand page margin, so it never covers content.
        <button type="button" className="fixed bottom-[4.25rem] right-4 z-40 grid size-10 place-items-center rounded-full border border-line bg-surface text-ink shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-accent hover:text-accent-text sm:bottom-[4.75rem] sm:right-5" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" title="Back to top">
          <ArrowUp className="size-[18px]" aria-hidden="true" />
        </button>
      )}
    </>
  )
}
