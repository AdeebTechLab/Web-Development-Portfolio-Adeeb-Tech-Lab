import { useState } from 'react'
import type { Project } from '../lib/types'
import { cn, img } from '../lib/utils'

/**
 * The picture for a project: its cover image when there is one,
 * otherwise the logo on a branded panel (like the cards on adeebtechlab.com),
 * otherwise the project's initials.
 */
export function ProjectVisual({
  project,
  className,
  width = 800,
  priority = false,
  compact = false,
}: {
  project: Pick<Project, 'title' | 'coverImage' | 'logo'>
  className?: string
  width?: number
  priority?: boolean
  /** For small thumbnails (admin lists). */
  compact?: boolean
}) {
  const [coverFailed, setCoverFailed] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const cover = project.coverImage?.url

  if (cover && !coverFailed) {
    return (
      <img
        src={img(cover, width)}
        alt={project.coverImage?.alt || project.title}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setCoverFailed(true)}
        className={cn('h-full w-full object-cover', className)}
      />
    )
  }

  const initials = project.title
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w[0] ?? ''))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('')

  return (
    <div className={cn('relative grid h-full w-full place-items-center overflow-hidden bg-page-deep', className)}>
      {/* circuit traces + glow */}
      <svg className="absolute inset-0 h-full w-full text-accent/25" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M0 60h90l20 20h60M400 70h-80l-24 24h-50M0 170h70l26-26h52M400 160h-96l-18 18h-40" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="170" cy="80" r="2.5" fill="currentColor" />
        <circle cx="246" cy="94" r="2.5" fill="currentColor" />
        <circle cx="148" cy="144" r="2.5" fill="currentColor" />
        <circle cx="246" cy="178" r="2.5" fill="currentColor" />
      </svg>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--glow),transparent_60%)]" />
      {project.logo && !logoFailed ? (
        <span
          className={cn(
            'relative grid aspect-square place-items-center overflow-hidden rounded-full bg-white ring-accent',
            compact ? 'w-[44%] p-[3px] ring-2' : 'w-[34%] min-w-16 max-w-36 p-[6%] ring-[3px] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]',
          )}
        >
          <img
            src={img(project.logo, 320)}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setLogoFailed(true)}
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <span
          className={cn(
            'relative grid aspect-square place-items-center rounded-full bg-surface font-extrabold text-accent-text ring-accent',
            compact ? 'w-[44%] text-[0.6rem] ring-2' : 'w-[30%] min-w-14 max-w-32 text-2xl ring-[3px]',
          )}
        >
          {initials || 'AT'}
        </span>
      )}
    </div>
  )
}
