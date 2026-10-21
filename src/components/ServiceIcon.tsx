import {
  AppWindow, Bot, Cloud, Code, Database, Gauge, Globe, GraduationCap, Layers, LayoutDashboard, Megaphone, Palette, PenTool,
  Plug, RefreshCw, Rocket, Search, Server, ShieldCheck, ShoppingCart, Smartphone, Sparkles, Target, Wrench, type LucideIcon,
} from 'lucide-react'

/** Icons an admin can pick for a web service. */
export const SERVICE_ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  globe: { icon: Globe, label: 'Globe (websites)' },
  'app-window': { icon: AppWindow, label: 'Window (web apps)' },
  'shopping-cart': { icon: ShoppingCart, label: 'Cart (e-commerce)' },
  target: { icon: Target, label: 'Target (landing pages)' },
  'graduation-cap': { icon: GraduationCap, label: 'Cap (portals & LMS)' },
  'layout-dashboard': { icon: LayoutDashboard, label: 'Dashboard (admin panels)' },
  'pen-tool': { icon: PenTool, label: 'Pen (UI/UX)' },
  palette: { icon: Palette, label: 'Palette (design)' },
  refresh: { icon: RefreshCw, label: 'Refresh (redesign)' },
  wrench: { icon: Wrench, label: 'Wrench (maintenance)' },
  gauge: { icon: Gauge, label: 'Gauge (speed)' },
  search: { icon: Search, label: 'Search (SEO)' },
  server: { icon: Server, label: 'Server (hosting)' },
  cloud: { icon: Cloud, label: 'Cloud' },
  plug: { icon: Plug, label: 'Plug (integrations)' },
  database: { icon: Database, label: 'Database' },
  code: { icon: Code, label: 'Code' },
  smartphone: { icon: Smartphone, label: 'Phone (mobile-friendly)' },
  shield: { icon: ShieldCheck, label: 'Shield (security)' },
  rocket: { icon: Rocket, label: 'Rocket (launch)' },
  layers: { icon: Layers, label: 'Layers' },
  sparkles: { icon: Sparkles, label: 'Sparkles (AI)' },
  bot: { icon: Bot, label: 'Robot (automation)' },
  megaphone: { icon: Megaphone, label: 'Megaphone (marketing)' },
}

export function ServiceIcon({ name, className = 'size-5' }: { name: string; className?: string }) {
  const Icon = SERVICE_ICONS[name]?.icon ?? Globe
  return <Icon className={className} aria-hidden="true" />
}
