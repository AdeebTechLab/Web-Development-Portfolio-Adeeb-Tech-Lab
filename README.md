# Adeeb Technology Lab — Portfolio Website

A responsive company portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Company services and project portfolio
- Searchable projects and project categories
- Responsive desktop and mobile navigation
- Dark and light themes
- Contact form with validation and success feedback
- FAQ section and CEO profile
- Back-to-top button and scroll progress bar
- Admin panel for managing projects, services, clients, and website content
- Responsive design for desktop, tablet, and mobile devices

## Admin Panel

Open `/admin` to access the admin panel.

**Security note:** This is a frontend-only project. Admin login is not secure production authentication. Do not store confidential information in the admin panel.

## Run Locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build Project

```bash
npm run build
```

## GitHub and Vercel Deployment

1. Upload the project to GitHub.
2. Import the repository into Vercel.
3. Deploy the project.
4. Configure your custom domain if required.

## Before Publishing

- Review company information and project details.
- Remove any private credentials or sensitive information.
- Use secure server-backed authentication if the admin panel will manage private data.
