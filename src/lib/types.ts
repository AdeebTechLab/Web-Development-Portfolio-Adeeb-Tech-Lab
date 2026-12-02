export type ProjectStatus = 'completed' | 'ongoing' | 'demo'

export interface ImageItem {
  url: string
  alt: string
}

export interface LinkItem {
  label: string
  url: string
}

/** A web service we offer. */
export interface Service {
  id: string
  slug: string
  name: string
  description: string
  /** Icon key from src/components/ServiceIcon.tsx */
  icon: string
  order: number
}

/** A category used to organize projects in the Work section. */
export interface ProjectCategory {
  id: string
  slug: string
  name: string
  description: string
  /** Icon key from src/components/ServiceIcon.tsx */
  icon: string
  order: number
}

export interface Technology {
  id: string
  name: string
  /** Icon key from src/components/TechIcon.tsx ('' shows initials) */
  icon: string
  group: string
  order: number
  showOnSite: boolean
}

export interface Testimonial {
  quote: string
  author: string
  role: string
}

export interface Client {
  id: string
  name: string
  logo: string
  website: string
  industry: string
  /** Only add testimonials the client actually gave and agreed to show. */
  testimonial: Testimonial | null
  showOnSite: boolean
  order: number
}

export interface Project {
  id: string
  slug: string
  title: string
  summary: string
  description: string
  coverImage: ImageItem | null
  logo: string
  gallery: ImageItem[]
  /** Project category ids. The first one is the main category. */
  categoryIds: string[]
  /** Services provided for this project. */
  serviceIds: string[]
  clientId: string
  technologies: string[]
  features: string[]
  problem: string
  solution: string
  liveUrl: string
  sourceUrl: string
  extraLinks: LinkItem[]
  /** YYYY-MM */
  completedAt: string
  status: ProjectStatus
  published: boolean
  featured: boolean
  /** Our own product or website, not client work. Shows an “In-house” badge. */
  inHouse: boolean
  order: number
  createdAt: number
  updatedAt: number
}

export interface ProcessStep {
  title: string
  text: string
}

export interface Office {
  city: string
  address: string
  phone: string
}

export interface SocialLink {
  name: string
  /** Icon key for BrandIcon */
  icon: string
  url: string
}

export interface CeoInfo {
  name: string
  role: string
  photo: string
  /** Paragraphs separated by a blank line */
  bio: string
  highlights: string[]
  portfolioUrl: string
  linkedinUrl: string
}

export interface SiteSettings {
  companyName: string
  tagline: string
  established: number
  heroTitle: string
  heroText: string
  heroWords: string[]
  whatsappNumber: string
  whatsappDisplay: string
  whatsappMessage: string
  email: string
  hours: string
  offices: Office[]
  socials: SocialLink[]
  ceo: CeoInfo
  process: ProcessStep[]
}

export interface SiteData {
  app: 'adeebtechlab-web'
  version: 1
  updatedAt: number
  settings: SiteSettings
  services: Service[]
  categories: ProjectCategory[]
  technologies: Technology[]
  clients: Client[]
  projects: Project[]
}

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: 'Completed',
  ongoing: 'Ongoing',
  demo: 'Demo / Sample',
}

export const TECH_GROUPS = ['Frontend', 'Backend & Database', 'CMS & E-commerce', 'Design & Tools', 'Hosting & Deployment'] as const
