import { useState } from 'react'
import type { Project } from '../lib/types'
import { cn, img, initials as initialsOf } from '../lib/utils'

/**
 * The picture for a project: its cover image (a screenshot of the real site) when there is one,
 * otherwise the logo on a branded panel (like the cards on adeebtechlab.com),
 * otherwise the project's initials.
 */
export function ProjectVisual({
  project,
  className,
  width = 800,
  priority = false,
  compact = false,
  logoBadge = false,
}: {
  project: Pick<Project, 'title' | 'coverImage' | 'logo'>
  className?: string
  width?: number
  priority?: boolean
  /** For small thumbnails (admin lists). */
  compact?: boolean
  /** Show the project logo in a corner of the cover screenshot (project cards). */
  logoBadge?: boolean
}) {
  const [coverFailed, setCoverFailed] = useState(false)
  const [logoFailed, setLogoFailed] = useState(false)
  const cover = project.coverImage?.url

  if (cover && !coverFailed) {
    return (
      <div className={cn('relative h-full w-full overflow-hidden bg-page-deep', className)}>
        <img
          src={img(cover, width)}
          alt={project.coverImage?.alt || project.title}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setCoverFailed(true)}
          className="h-full w-full object-cover object-top"
        />
        {logoBadge && project.logo && !logoFailed && (
          <span className="absolute bottom-3 left-3 grid size-11 place-items-center overflow-hidden rounded-full bg-white p-1 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.6)] ring-2 ring-accent">
            <img src={img(project.logo, 120)} alt="" loading="lazy" decoding="async" onError={() => setLogoFailed(true)} className="h-full w-full object-contain" />
          </span>
        )}
      </div>
    )
  }

  const initials = initialsOf(project.title)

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
            'relative aspect-square overflow-hidden rounded-full bg-white ring-accent',
            compact ? 'w-[44%] ring-2' : 'w-[34%] min-w-16 max-w-36 ring-[3px] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]',
          )}
        >
          {/* Inset by a share of the circle itself. (Percentage padding is measured from the
              whole panel's width, which shrank the logo to a dot on wide banners.) */}
          <img
            src={img(project.logo, 320)}
            alt=""
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setLogoFailed(true)}
            className={cn('absolute object-contain', compact ? 'inset-[6%] h-[88%] w-[88%]' : 'inset-[12%] h-[76%] w-[76%]')}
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
