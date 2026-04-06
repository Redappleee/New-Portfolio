# Premium Modern Portfolio (Next.js)

A full-fledged, motion-rich developer portfolio built with modern tooling:
- Next.js (App Router) + React + TypeScript
- Tailwind CSS + Radix UI
- GSAP (ScrollTrigger) + Framer Motion
- Three.js (`@react-three/fiber` + `drei`) for subtle 3D hero visuals
- Lenis smooth scrolling
- MongoDB + Mongoose models
- Next.js API routes for projects, blog, contact, and admin content ops
- Nodemailer integration for contact emails

## Features

- Premium, immersive long-form homepage
- Required pages: Home, About, Projects, Blog, Contact
- Optional admin route scaffold (`/admin`) + protected admin APIs
- Scroll-triggered reveals, parallax, magnetic buttons, hover interactions
- Custom cursor, preloader, and smooth page transitions
- Project filtering + detailed project pages
- Blog listing + markdown-based detail pages
- SEO baseline: metadata, sitemap, robots
- Responsive, accessible-first UI structure

## Project Structure

```txt
app/
  about/
  blog/
  contact/
  projects/
  admin/
  api/
components/
  common/
  contact/
  home/
  layout/
  projects/
  blog/
  ui/
animations/
hooks/
lib/
models/
data/
content/posts/
styles/
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill values:

```bash
cp .env.example .env.local
```

Required for full backend features:
- `MONGODB_URI`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
- `CONTACT_RECEIVER`
- `ADMIN_SECRET`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_ENABLE_3D_HERO` (optional, defaults to `true`; set `false` to disable 3D hero)

If `MONGODB_URI` is missing, the app automatically falls back to local sample content from `data/` and `content/posts/`.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3008](http://localhost:3008)

## Build

```bash
npm run lint
npm run build
npm run start
```

## API Endpoints

Public:
- `GET /api/projects`
- `GET /api/projects/[slug]`
- `GET /api/blog`
- `GET /api/blog/[slug]`
- `POST /api/contact`

Admin (protected by `Authorization: Bearer <ADMIN_SECRET>`):
- `POST /api/admin/projects`
- `PUT /api/admin/projects`
- `POST /api/admin/blog`
- `PUT /api/admin/blog`

## MongoDB Schemas

- `Project` model: title, slug, summary, description, category, media, tags, links, featured, year
- `BlogPost` model: title, slug, excerpt, cover, tags, publish info, markdown content
- `ContactMessage` model: name, email, company, message

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import project in [Vercel](https://vercel.com/new).
3. Configure environment variables from `.env.example`.
4. Deploy.
5. (Optional) Connect a custom domain and update `NEXT_PUBLIC_SITE_URL`.

## Notes

- The 3D hero is enabled by default and uses native `three`; set `NEXT_PUBLIC_ENABLE_3D_HERO=false` to use animated gradient fallback instead.
- Blog markdown content can be edited under `content/posts/*.md`.
- Replace sample images and links with your real portfolio assets.
