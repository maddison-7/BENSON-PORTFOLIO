# Benson Wilfred Madila — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS v4
- Framer Motion (animations) + Lenis (smooth scroll)
- React Three Fiber + drei (3D hero scene)
- react-hook-form + Zod (contact form validation)
- EmailJS (contact form delivery, no backend required)
- next-themes (dark/light mode)
- Custom i18n (English / Kiswahili toggle — see [src/lib/i18n](src/lib/i18n))
- lucide-react + react-icons (icons)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you deploy — things to fill in

This is a real, MVP-scoped build using only verified content. A few pieces are intentionally left as placeholders rather than invented:

1. ~~Resume PDF~~ — done (`public/resume.pdf`).
2. ~~Profile photo~~ — done (`public/profile.jpg`, wired via `photoUrl` in `profile` in [src/lib/data.ts](src/lib/data.ts)).
3. **Cafeteria Management System & Human Resource Information System projects** — repo links and tech stacks are marked `TODO` in [src/lib/data.ts](src/lib/data.ts). Fill these in once the repos are public.
4. **Favicon** — currently the default Next.js icon at `src/app/favicon.ico`. Replace with your own.
5. **EmailJS** — the contact form needs a free EmailJS account:
   - Create a service + email template at https://www.emailjs.com
   - Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - Your EmailJS template should reference `{{from_name}}`, `{{from_email}}`, and `{{message}}` variables
6. **Site URL** — set `NEXT_PUBLIC_SITE_URL` in `.env.local` (and in your Vercel project's environment variables) to your deployed domain, used for SEO metadata and `sitemap.xml`.

## Content source of truth

All personal/professional content (name, education, experience, projects, skills, contact links) lives in [src/lib/data.ts](src/lib/data.ts) — edit that file to update the site, no need to touch components.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Add the environment variables from `.env.example` in the Vercel project settings.
4. Deploy. Vercel will build and host the app automatically on every push to `main`.

## What's intentionally not built yet

This is phase 1 (MVP) of a larger portfolio spec. Sections deferred until there's real content to back them (rather than fabricated placeholder data): Testimonials, Research/Publications, Certificates, GitHub contribution graph, Blog. Also deferred: Three.js/Spline 3D scenes, command palette, PWA/offline support. These can be layered on in follow-up passes.
