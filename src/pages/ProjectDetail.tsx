import { useMemo, useState, type ReactNode } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowUpRight, Check, ChevronRight, Code, Eye, Pencil } from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { useWhatsApp } from '../hooks/useWhatsApp'
import { useSeo } from '../lib/seo'
import { STATUS_LABELS, type ImageItem, type Project } from '../lib/types'
import { cn, formatMonth, img, linkLabel, paragraphs, projectInquiryMessage, projectUrl, safeUrl, shareImage } from '../lib/utils'
import { CallToAction } from '../components/CallToAction'
import { BrandIcon } from '../components/icons/BrandIcon'
import { useSetWhatsAppMessage } from '../components/layout/WhatsAppContext'
import { Lightbox } from '../components/Lightbox'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectVisual } from '../components/ProjectVisual'
import { ShareButtons } from '../components/ShareButtons'
import { TechIcon } from '../components/TechIcon'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug = '' } = useParams()
  const [params] = useSearchParams()
  const preview = params.get('preview') === '1'
  const { site } = useContent()
  const project = site.projects.find((p) => p.slug === slug && (p.published || preview))
  if (!project) return <NotFound title="This project isn’t available" text="It may have been moved or renamed. Browse our other work instead." />
  return <ProjectView key={project.id} project={project} />
}

function ProjectView({ project }: { project: Project }) {
  const { settings, projects, categoryById, serviceById, clientById, techByName } = useContent()
  const wa = useWhatsApp()
  const [lightbox, setLightbox] = useState<number | null>(null)
  const services = project.serviceIds.map((id) => serviceById.get(id)).filter((s) => !!s)
  const category = categoryById.get(project.categoryIds[0] ?? '')
  const client = clientById.get(project.clientId)
  const inquiry = projectInquiryMessage(settings.companyName, project)

  useSetWhatsAppMessage(inquiry)
  useSeo({
    title: project.title,
    description: project.summary,
    image: shareImage(project.coverImage?.url, project.logo),
    path: `/work/${project.slug}`,
    noindex: !project.published,
    type: 'article',
  })

  const images: ImageItem[] = useMemo(() => {
    const seen = new Set<string>()
    return [...(project.coverImage ? [project.coverImage] : []), ...project.gallery].filter((i) => (seen.has(i.url) ? false : (seen.add(i.url), true)))
  }, [project])

  const related = useMemo(() => {
    const score = (p: Project) => (p.categoryIds[0] === project.categoryIds[0] ? 3 : 0) + p.categoryIds.filter((id) => project.categoryIds.includes(id)).length
    return projects
      .filter((p) => p.id !== project.id)
      .map((p) => ({ p, s: score(p) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 3)
      .map((x) => x.p)
  }, [projects, project])

  type Fact = { label: string; value: ReactNode }
  const factList: Array<Fact | null> = [
    client ? { label: 'Client', value: safeUrl(client.website) ? <a href={safeUrl(client.website)} target="_blank" rel="noopener noreferrer" className="hover:text-accent-text">{client.name}</a> : client.name } : null,
    !client && project.inHouse ? { label: 'Client', value: `In-house (${settings.companyName})` } : null,
    category ? { label: 'Category', value: <Link to={`/work?category=${category.slug}`} className="hover:text-accent-text">{category.name}</Link> } : null,
    { label: 'Status', value: STATUS_LABELS[project.status] },
    project.completedAt ? { label: project.status === 'ongoing' ? 'Started' : 'Completed', value: formatMonth(project.completedAt) } : null,
  ]
  const facts = factList.filter((x): x is Fact => !!x)
  const story = paragraphs(project.description)
  const live = safeUrl(project.liveUrl)
  const source = safeUrl(project.sourceUrl)
  const testimonial = client?.testimonial

  return (
    <>
      {!project.published && (
        <div className="border-b border-accent/40 bg-accent-soft">
          <div className="container-x flex flex-col gap-2 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <Eye className="size-4 text-accent-text" aria-hidden="true" />
              Preview: this project is a draft, so it isn’t listed on the website.
            </p>
            <Link to={`/admin/projects/${project.id}`} className="btn btn-outline btn-sm self-start">
              <Pencil className="size-4" aria-hidden="true" />
              Edit project
            </Link>
          </div>
        </div>
      )}

      <article>
        <header className="container-x pt-8 md:pt-12">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-ink-faint">
            <Link to="/work" className="hover:text-ink">
              Our work
            </Link>
            {category && (
              <>
                <ChevronRight className="size-4" aria-hidden="true" />
                <Link to={`/work?service=${category.slug}`} className="hover:text-ink">
                  {category.name}
                </Link>
              </>
            )}
          </nav>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              {(project.status !== 'completed' || project.inHouse) && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.inHouse && <span className="chip">In-house project</span>}
                  {project.status !== 'completed' && <span className="chip chip-accent">{STATUS_LABELS[project.status]}</span>}
                </div>
              )}
              <h1 className="text-[2rem] font-extrabold leading-tight text-ink sm:text-5xl">{project.title}</h1>
              {project.summary && <p className="mt-4 max-w-2xl text-lg text-ink-muted">{project.summary}</p>}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              {live && (
                <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  {linkLabel(live)}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              <a href={wa.link(inquiry)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <BrandIcon name="whatsapp" className="size-[18px] text-whatsapp" />
                Get a similar website
              </a>
            </div>
          </div>
        </header>

        <section className="container-x mt-10" aria-label="Project images">
          <button
            type="button"
            className="block w-full overflow-hidden rounded-3xl border border-line bg-surface disabled:cursor-default"
            onClick={() => images.length && setLightbox(0)}
            disabled={!images.length}
            aria-label={images.length ? 'Open image viewer' : undefined}
          >
            {/* A real screenshot gets room to be seen; a logo-only panel stays a slim banner */}
            <div className={cn('w-full', project.coverImage ? 'aspect-[16/10] max-h-[640px]' : 'aspect-[5/2] max-h-64 sm:aspect-[4/1]')}>
              <ProjectVisual project={project} width={1600} priority />
            </div>
          </button>
          {images.length > 1 && (
            <ul className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
              {images.map((im, i) => (
                <li key={im.url} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setLightbox(i)}
                    className="block h-20 w-32 overflow-hidden rounded-xl border border-line hover:border-accent sm:h-24 sm:w-40"
                    aria-label={`Open image ${i + 1}${im.alt ? `: ${im.alt}` : ''}`}
                  >
                    <img src={img(im.url, 360)} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="container-x mt-12 grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-14">
          <div className="min-w-0 space-y-12">
            {story.length > 0 && (
              <section>
                <h2 className="text-2xl font-extrabold text-ink">Overview</h2>
                <div className="prose-body mt-4 max-w-[68ch] text-ink-muted">
                  {story.map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                </div>
              </section>
            )}
            {(project.problem || project.solution) && (
              <section className="grid gap-4 md:grid-cols-2">
                {project.problem && (
                  <div className="card p-6">
                    <h2 className="text-sm font-bold text-ink-faint">The challenge</h2>
                    <p className="mt-2 text-ink">{project.problem}</p>
                  </div>
                )}
                {project.solution && (
                  <div className="card border-accent/40 p-6">
                    <h2 className="text-sm font-bold text-accent-text">What we built</h2>
                    <p className="mt-2 text-ink">{project.solution}</p>
                  </div>
                )}
              </section>
            )}
            {project.features.length > 0 && (
              <section>
                <h2 className="text-2xl font-extrabold text-ink">Key features</h2>
                {/* With an odd number of features, the last one spans both columns so the grid stays even */}
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.features.map((f, i) => (
                    <li key={f} className={cn('flex gap-3 rounded-xl border border-line p-4 text-ink', i === project.features.length - 1 && project.features.length % 2 === 1 && 'sm:col-span-2')}>
                      <Check className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {testimonial && (
              <figure className="card p-7">
                <blockquote className="text-lg font-medium text-ink">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-ink-muted">
                  <span className="font-bold text-ink">{testimonial.author || client!.name}</span>
                  {[testimonial.role, client!.name].filter(Boolean).length > 0 && <span>, {[testimonial.role, client!.name].filter(Boolean).join(', ')}</span>}
                </figcaption>
              </figure>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h2 className="text-base font-bold text-ink">Project details</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {facts.map((f) => (
                  <div key={f.label} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
                    <dt className="text-ink-faint">{f.label}</dt>
                    <dd className="text-right font-semibold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
              {services.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-xs font-bold text-ink-faint">Services provided</h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {services.map((s) => (
                      <li key={s.id}>
                        <span className="chip chip-accent">{s.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.technologies.length > 0 && (
                <div className="mt-5">
                  <h3 className="text-xs font-bold text-ink-faint">Technologies</h3>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {project.technologies.map((t) => {
                      const tech = techByName.get(t.toLowerCase())
                      return (
                        <li key={t} className="chip">
                          {tech?.icon && <TechIcon icon={tech.icon} name={tech.name} className="size-3.5" />}
                          {t}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
              {(source || project.extraLinks.length > 0) && (
                <div className="mt-5">
                  <h3 className="text-xs font-bold text-ink-faint">Links</h3>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {project.extraLinks.map((l) => {
                      const href = safeUrl(l.url)
                      return href ? (
                        <li key={l.url}>
                          <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-accent-text hover:underline">
                            <ArrowUpRight className="size-4" aria-hidden="true" /> {l.label || linkLabel(href, 'Open link')}
                          </a>
                        </li>
                      ) : null
                    })}
                    {source && (
                      <li>
                        <a href={source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-accent-text hover:underline">
                          <Code className="size-4" aria-hidden="true" /> Source code
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>

            <div className="card p-6">
              <h2 className="text-base font-bold text-ink">Want a website like this?</h2>
              <p className="mt-2 text-sm text-ink-muted">Send us this project on WhatsApp and tell us what you’d change for your business.</p>
              <a href={wa.link(inquiry)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-4 w-full">
                <BrandIcon name="whatsapp" className="size-[18px]" />
                Get a similar website
              </a>
              <div className="mt-5 border-t border-line pt-5">
                <h3 className="mb-3 text-xs font-bold text-ink-faint">Share this project</h3>
                <ShareButtons url={projectUrl(project.slug)} title={`${project.title} by ${settings.companyName}`} />
              </div>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="container-x mt-16" aria-labelledby="related-heading">
          <div className="flex items-end justify-between gap-4">
            <h2 id="related-heading" className="text-2xl font-extrabold text-ink sm:text-3xl">
              Related projects
            </h2>
            <Link to="/work" className="text-sm font-semibold text-accent-text hover:underline">
              All work
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.id} project={p} category={categoryById.get(p.categoryIds[0] ?? '')} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-16">
        <CallToAction title="Want a website like this?" message={inquiry} />
      </div>

      {lightbox !== null && <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />}
    </>
  )
}
