# Adeeb Technology Lab — Portfolio Website

Responsive portfolio website for Adeeb Technology Lab, built with **Vite, React, TypeScript and Tailwind CSS**. It includes an in-browser admin panel and is designed for static hosting such as Vercel.

## Features

- Home page with services, work, technologies, process, clients, CEO profile, FAQ and contact form.
- Searchable project listing, project categories and project detail pages with share and copy-link controls.
- Desktop navigation, mobile menu, site search (also opens with `Ctrl+K` or `⌘K`), skip-to-content link and sticky header.
- Scroll progress bar, back-to-top button, floating WhatsApp contact button and responsive loading states.
- Dark and light themes, reduced-motion support, print stylesheet and hover/focus states.
- Accessible contact form validation and success feedback, plus confirmation dialogs for destructive admin actions.
- Footer shows the date of the latest site build.

## Admin panel

Open `/admin` or use the small **©** link in the footer. The first login is:

| Field | Initial value |
| --- | --- |
| Email | `info@adeebtechlab.com` |
| Password | `tech123` |

After signing in, go to **Admin credentials** to change the email and password. A new password must be at least 8 characters. Updated credentials are saved in that browser; clearing the site's browser storage resets them to the initial values.

> **Security note:** This is a static, front-end-only project. The initial login code is included in the public JavaScript, and browser-only checks can be bypassed by someone with technical access. The login is a convenience gate, not secure production authentication. Do not use it to protect confidential information. Strong access control requires a server-backed authentication service and credentials kept on the server.

### Admin pages

| Page | What it manages |
| --- | --- |
| Dashboard | Counts, recent projects, publishing status and browser storage |
| Projects | Add, edit, duplicate, delete, publish/draft, feature, reorder, preview and copy links |
| Services | Services shown in the Services section |
| Clients | Client details, logos, visibility and testimonials |
| Technology stack | Technologies, groups, logos, order and visibility |
| Site content | Company, hero, contact details, offices, CEO profile, process and social links |
| Publish & backup | Download publish data, back up, import or discard browser changes |
| Admin credentials | Change the admin email and password for this browser |

Content edits are stored in the current browser. To publish them, use **Publish & backup › Download publish file**, replace `src/data/site-data.json` with the downloaded file, then commit and deploy the change. Uploaded images count toward browser storage (commonly about 5 MB); use hosted image URLs for larger collections.

Project categories are separate from services. Create categories from the project editor; they organize and filter projects in the Work section and do not add services.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. The admin panel is at <http://localhost:5173/admin>.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with live reload |
| `npm run typecheck` | Run TypeScript checks |
| `npm run build` | Type-check and build the production site in `dist/`; also refresh sitemap files |
| `npm run preview` | Preview the production build locally |
| `npm run build:preview` | Build a single-file preview in `dist-preview/` |

## GitHub and Vercel deployment

1. Create a GitHub repository and upload this project folder. The included `.gitignore` excludes `node_modules`, build output, local environment files and deployment metadata.
2. In Vercel, import the GitHub repository. Vercel uses the included project configuration and runs the production build.
3. Optionally set `VITE_SITE_URL` to the public site address (for example, `https://www.adeebtechlab.com`) so canonical links and the sitemap use the right domain. See `.env.example` for the local format; do not commit real secrets.
4. Add the custom domain in Vercel project settings if needed.

## Project structure

```text
src/data/site-data.json       Published site content
src/store/                    Content loading and browser-side admin changes
src/components/sections/      Home page sections, including FAQ and contact
src/components/layout/        Public header, footer and shared layout
src/pages/                    Home, work and project pages
src/pages/admin/              Admin login and content-management pages
src/lib/adminAuth.ts          Browser-side admin login and credential handling
scripts/sitemap.ts            Sitemap generation during production builds
docs/ADMIN-GUIDE.md           Admin usage guide
```

## Before publishing

- Review the starter project, client and CEO content; replace anything that is outdated or inaccurate.
- Add approved project screenshots and remove technologies or testimonials that should not appear publicly.
- Change the initial admin credentials for your browser. For private or sensitive admin data, add a server-backed authentication service before relying on the admin panel.
