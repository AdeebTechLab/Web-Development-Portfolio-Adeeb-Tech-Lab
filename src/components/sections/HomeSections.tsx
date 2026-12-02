import { useMemo, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight, BadgeCheck, Quote } from 'lucide-react'
import { useContent } from '../../hooks/useContent'
import { useWhatsApp } from '../../hooks/useWhatsApp'
import { cn, img, initials, paragraphs, safeUrl } from '../../lib/utils'
import { TECH_GROUPS } from '../../lib/types'
import { BrandIcon } from '../icons/BrandIcon'
import { ProjectCard } from '../ProjectCard'
import { ServiceIcon } from '../ServiceIcon'
import { TechIcon } from '../TechIcon'
import { TypedWords } from '../TypedWords'
import { CodeToSite } from './CodeToSite'

export function SectionHeading({ title, text, aside }: { title: string; text?: string; aside?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">{title}</h2>
        {text && <p className="mt-3 text-base text-ink-muted sm:text-lg">{text}</p>}
      </div>
      {aside}
    </div>
  )
}

/** Number of published projects per category id. */
function useCategoryCounts() {
  const { projects } = useContent()
  return useMemo(() => {
    const m = new Map<string, number>()
    projects.forEach((p) => p.categoryIds.forEach((id) => m.set(id, (m.get(id) ?? 0) + 1)))
    return m
  }, [projects])
}

/* ---------------- Hero ---------------- */
export function Hero() {
  const { settings, projects, services, clients } = useContent()
  const wa = useWhatsApp()
  // Worked out from the founding year, so it stays correct every year (and matches the CEO section).
  const years = new Date().getFullYear() - settings.established
  const shownClients = clients.filter((c) => c.showOnSite).length

  const stats = [
    { k: 'Years in business', v: `${years}+`, note: `Since ${settings.established}` },
    { k: 'Projects in this portfolio', v: String(projects.length) },
    { k: 'Web services we offer', v: String(services.length) },
    shownClients ? { k: 'Organisations worked with', v: String(shownClients) } : null,
  ].filter((s): s is { k: string; v: string; note?: string } => !!s)

  return (
    <section className="relative overflow-hidden pb-4">
      <div className="container-x grid items-center gap-12 pb-10 pt-10 md:pb-16 md:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pb-20">
        <div className="hero-rise max-w-2xl">
          {settings.tagline && <p className="text-sm font-semibold tracking-wide text-accent-text">{settings.tagline}</p>}
          <h1 className="mt-4 text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.3rem]">{settings.heroTitle}</h1>
          {settings.heroWords.length > 0 && (
            <p className="mt-5 text-lg font-semibold text-ink">
              <span className="text-ink-muted">We build </span>
              <TypedWords className="text-accent-text" words={settings.heroWords} />
            </p>
          )}
          {settings.heroText && <p className="mt-4 max-w-xl text-base text-ink-muted sm:text-lg">{settings.heroText}</p>}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/work" className="btn btn-primary">
              See our work
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a href={wa.link()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <BrandIcon name="whatsapp" className="size-[18px] text-whatsapp" />
              Message us on WhatsApp
            </a>
          </div>
        </div>
        <div className="relative pb-6 sm:px-4">
          <CodeToSite />
        </div>
      </div>

      <div className="container-x">
        <dl className={cn('grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line', stats.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3')}>
          {stats.map((s) => (
            <div key={s.k} className="bg-page px-5 py-5">
              <dt className="text-xs font-medium text-ink-faint">{s.k}</dt>
              <dd className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-ink">{s.v}</span>
                {s.note && <span className="text-xs font-medium text-ink-faint">{s.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------------- Services ---------------- */
export function ServicesSection() {
  const { services, projects } = useContent()
  const [all, setAll] = useState(false)
  const counts = useMemo(() => {
    const m = new Map<string, number>()
    projects.forEach((p) => p.serviceIds.forEach((s) => m.set(s, (m.get(s) ?? 0) + 1)))
    return m
  }, [projects])
  if (!services.length) return null

  return (
    <section id="services" className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHeading title="Web services we offer" text="Everything you need to get online and grow, from your first website to custom web applications and ongoing support." />
        <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3">
          {services.map((s, i) => {
            const count = counts.get(s.id) ?? 0
            // Every card ends with the same kind of link, so the rows line up: examples when we
            // have some, otherwise a quick way to ask about the service.
            const footer = count > 0 ? `See ${count} ${count === 1 ? 'project' : 'projects'}` : 'Ask about this service'
            return (
              <li key={s.id} className={cn('border-t border-line', i >= 6 && !all && 'max-sm:hidden')}>
                <Link
                  to={count > 0 ? `/work?service=${s.slug}` : '/#contact'}
                  state={count > 0 ? undefined : { service: s.name }}
                  className="group -mx-3 flex h-full gap-4 rounded-xl px-3 py-6 transition-colors hover:bg-surface/50"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text">
                    <ServiceIcon name={s.icon} />
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="font-bold text-ink group-hover:text-accent-text">{s.name}</span>
                    <span className="mt-1 text-sm text-ink-muted">{s.description}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-accent-text">
                      {footer}
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        {services.length > 6 && !all && (
          <button type="button" className="btn btn-outline mt-4 w-full sm:hidden" onClick={() => setAll(true)}>
            Show all {services.length} services
          </button>
        )}
      </div>
    </section>
  )
}

/* ---------------- Work ---------------- */
export function WorkSection() {
  const { projects, categories, categoryById } = useContent()
  const wa = useWhatsApp()
  const counts = useCategoryCounts()
  const [tab, setTab] = useState('all')
  const active = categoryById.get(tab)
  const shown = useMemo(() => (tab === 'all' ? projects : projects.filter((p) => p.categoryIds.includes(tab))).slice(0, 6), [projects, tab])
  // Categories with projects first; the rest follow, styled lighter, so every service is still listed.
  const tabs = useMemo(() => [...categories.filter((c) => counts.get(c.id)), ...categories.filter((c) => !counts.get(c.id))], [categories, counts])
  if (!projects.length) return null

  return (
    <section id="work" className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHeading
          title="Our work"
          text="Websites and web apps we have designed, built and launched. Open any project for the full story."
          aside={
            <Link to="/work" className="btn btn-outline self-start sm:self-auto">
              See all work
            </Link>
          }
        />
        {/* Every service has a filter, with its project count, so none is missing. */}
        {categories.length > 0 && (
          <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter by category">
            {[{ id: 'all', name: 'All' }, ...tabs].map((c) => {
              const count = c.id === 'all' ? projects.length : (counts.get(c.id) ?? 0)
              const on = tab === c.id
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(c.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                    on
                      ? 'border-accent bg-accent text-on-accent'
                      : count
                        ? 'border-line text-ink-muted hover:border-line-strong hover:text-ink'
                        : 'border-dashed border-line text-ink-faint hover:border-line-strong hover:text-ink-muted',
                  )}
                >
                  {c.name}
                  <span className={cn('text-xs', on ? 'text-on-accent/70' : 'text-ink-faint')}>{count}</span>
                </button>
              )
            })}
          </div>
        )}
        {shown.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} category={categoryById.get(p.categoryIds[0] ?? '')} />
            ))}
          </div>
        ) : (
          <div className="card mt-8 flex flex-col items-center gap-4 px-6 py-12 text-center">
            <p className="text-lg font-bold text-ink">No public {active?.name ?? ''} case study yet</p>
            <p className="max-w-md text-sm text-ink-muted">
              We offer {active ? active.name.toLowerCase() : 'this service'}, but these projects are private or still in progress. Tell us what you need and we’ll share relevant examples.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a className="btn btn-whatsapp" href={wa.link(`Hi, I'm interested in ${active?.name ?? 'a website'}.`)} target="_blank" rel="noopener noreferrer">
                <BrandIcon name="whatsapp" className="size-[18px]" />
                Ask on WhatsApp
              </a>
              <Link to="/#contact" state={{ service: active?.name }} className="btn btn-outline">
                Send a message
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------------- Technology stack ---------------- */
export function TechStackSection() {
  const { technologies } = useContent()
  const visible = technologies.filter((t) => t.showOnSite)
  const groups = useMemo(() => {
    const names = [...TECH_GROUPS, ...new Set(visible.map((t) => t.group).filter((g) => !(TECH_GROUPS as readonly string[]).includes(g)))]
    return names.map((g) => ({ name: g, items: visible.filter((t) => t.group === g) })).filter((g) => g.items.length)
  }, [visible])
  if (!visible.length) return null

  return (
    <section id="tech" className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHeading title="Technologies we use" text="Modern, proven tools, chosen for each project so your website is fast, secure and easy to grow." />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {groups.map((g) => (
            <div key={g.name} className="grid gap-4 py-6 md:grid-cols-[190px_1fr] md:items-start">
              <h3 className="text-sm font-bold text-ink md:pt-3">{g.name}</h3>
              {/* A grid (not free wrapping) so chips line up in even columns and never leave a lone chip on a row */}
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {g.items.map((t) => (
                  <li
                    key={t.id}
                    className="group flex min-h-11 items-center gap-2.5 rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm font-semibold text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    <span className="flex h-5 w-7 shrink-0 items-center justify-center">
                      <TechIcon icon={t.icon} name={t.name} fit hoverBrand className="h-5 max-w-7 transition-colors" />
                    </span>
                    <span className="min-w-0 truncate">{t.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Process ---------------- */
export function ProcessSection() {
  const { settings } = useContent()
  const steps = settings.process
  if (!steps.length) return null
  return (
    <section id="process" className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHeading title="How we build your project" text="A clear process, so you always know what happens next." />
        {/*
          Small screens: a vertical timeline (line down the left).
          Large screens: three steps per row, joined left to right by an arrowed line.
        */}
        <ol className="mt-12 grid gap-y-8 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
          {steps.map((s, i) => {
            const last = i === steps.length - 1
            const endOfRow = i % 3 === 2
            return (
              <li key={i} className="relative flex gap-4 lg:flex-col lg:gap-4">
                <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border-2 border-accent bg-page text-sm font-extrabold text-accent-text">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {/* vertical connector (small screens) */}
                {!last && <span className="absolute left-[21px] top-12 h-[calc(100%-1rem)] w-0.5 bg-accent/30 lg:hidden" aria-hidden="true" />}
                {/* horizontal connector to the next step in the same row (large screens) */}
                {!last && !endOfRow && (
                  <span className="absolute left-14 right-[-1.75rem] top-[21px] hidden h-0.5 bg-accent/30 lg:block" aria-hidden="true">
                    <span className="absolute -right-0.5 -top-[5px] size-3 rotate-45 border-r-2 border-t-2 border-accent/60" />
                  </span>
                )}
                <div className="pt-1.5 lg:pt-0">
                  <h3 className="font-bold text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-muted">{s.text}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Clients ---------------- */
function ClientLogo({ name, logo }: { name: string; logo: string }) {
  const [failed, setFailed] = useState(false)
  if (logo && !failed) {
    return (
      <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1.5 ring-2 ring-line-strong">
        <img src={img(logo, 160)} alt="" loading="lazy" className="h-full w-full object-contain" onError={() => setFailed(true)} />
      </span>
    )
  }
  // No logo yet: a brand-coloured monogram ("AndroidBull" → "AB") that looks intentional.
  return (
    <span className="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-deep text-lg font-extrabold tracking-tight text-on-accent ring-2 ring-line-strong" aria-hidden="true">
      {initials(name)}
    </span>
  )
}

export function ClientsSection() {
  const { clients } = useContent()
  const visible = clients.filter((c) => c.showOnSite)
  const testimonials = visible.filter((c) => c.testimonial)
  if (!visible.length) return null

  return (
    <section id="clients" className="section-y scroll-mt-20">
      <div className="container-x">
        <SectionHeading title="Clients we’ve worked with" text="Universities, colleges, media and technology brands that trust us with their websites and digital work." />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {visible.map((c) => {
            const site = safeUrl(c.website)
            const body = (
              <>
                <ClientLogo name={c.name} logo={c.logo} />
                <span className="text-center text-sm font-semibold leading-snug text-ink">{c.name}</span>
                {/* Pinned to the bottom, so every card's label sits at the same height */}
                {c.industry && <span className="mt-auto text-xs text-ink-faint">{c.industry}</span>}
              </>
            )
            const card = 'flex h-full flex-col items-center gap-3 rounded-2xl border border-line bg-surface p-5'
            return (
              <li key={c.id}>
                {site ? (
                  <a href={site} target="_blank" rel="noopener noreferrer" className={cn(card, 'transition-colors hover:border-accent/60')}>
                    {body}
                  </a>
                ) : (
                  <div className={card}>{body}</div>
                )}
              </li>
            )
          })}
        </ul>

        {testimonials.length > 0 && (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((c) => (
              <figure key={c.id} className="card flex flex-col p-6">
                <Quote className="size-6 text-accent-text" aria-hidden="true" />
                <blockquote className="mt-3 flex-1 text-ink">{c.testimonial!.quote}</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-bold text-ink">{c.testimonial!.author || c.name}</span>
                  <span className="block text-ink-faint">{[c.testimonial!.role, c.name].filter(Boolean).join(', ')}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------------- CEO ---------------- */
export function CeoSection() {
  const { settings } = useContent()
  const wa = useWhatsApp()
  const ceo = settings.ceo
  const [failed, setFailed] = useState(false)
  if (!ceo.name) return null
  const firstName = ceo.name.split(' ')[0]
  const portfolio = safeUrl(ceo.portfolioUrl)
  const linkedin = safeUrl(ceo.linkedinUrl)

  return (
    <section id="about" className="section-y scroll-mt-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface">
          <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)]" aria-hidden="true" />
          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[300px_1fr] lg:items-center lg:gap-14 lg:p-14">
            <div className="flex flex-col items-center text-center">
              {/* A portrait frame that matches the photo's shape, so it is not zoomed or cropped into an oval */}
              <span className="relative block aspect-[4/5] w-52 overflow-hidden rounded-[1.75rem] border-2 border-accent bg-page-deep shadow-[0_24px_60px_-24px_var(--accent)] sm:w-60">
                {ceo.photo && !failed ? (
                  <img src={img(ceo.photo, 600)} alt={ceo.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[center_20%]" onError={() => setFailed(true)} />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-5xl font-extrabold text-accent-text">{initials(ceo.name)}</span>
                )}
              </span>
              <p className="mt-6 text-xl font-extrabold text-ink">{ceo.name}</p>
              <p className="text-sm font-semibold text-accent-text">
                {ceo.role}
                {ceo.role && settings.companyName ? `, ${settings.companyName}` : ''}
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">Meet our CEO</h2>
              <div className="prose-body mt-5 max-w-[65ch] text-ink-muted">
                {paragraphs(ceo.bio).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {ceo.highlights.length > 0 && (
                <ul className="mt-6 grid gap-3">
                  {ceo.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-ink">
                      <BadgeCheck className="mt-0.5 size-[18px] shrink-0 text-accent-text" aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {portfolio && (
                  <a href={portfolio} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    View {firstName}’s portfolio
                  </a>
                )}
                <a href={wa.link(`Hi ${firstName}, I'd like to discuss a website.`)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  <BrandIcon name="whatsapp" className="size-[18px] text-whatsapp" />
                  Talk to {firstName}
                </a>
                {linkedin && (
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    <BrandIcon name="linkedin" className="size-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
