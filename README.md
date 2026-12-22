# Aditya Kohinoorkar — Professional Portfolio

A fast, accessible, statically rendered portfolio built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

**Tagline:** Engineering Intelligence. Building Solutions.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — hero, focus pillars, incoming opportunity, selected projects, journey, contact band |
| `/about` | Profile, education, interests and working approach |
| `/experience` | Experience timeline — Dentsu Global Services (incoming), Black Orange Talent, Infosys Springboard |
| `/projects` | Project index |
| `/projects/corridor-finance` | Case study: Corridor Finance — AI-Powered Cross-Border Remittance Platform |
| `/projects/ab-testing-decision-engine` | Case study: A/B Testing Decision Engine |
| `/projects/hyperspectral-anomaly-detection` | Case study: Hyperspectral Image Anomaly Detection (INCOWO 2026) |
| `/research` | Research overview — INCOWO 2026 |
| `/skills` | Categorised technical skills |
| `/achievements` | Research, internships, certifications and mentorship |
| `/resume` | Structured HTML resume with **Print / Save as PDF** |
| `/contact` | Email, LinkedIn and GitHub |

Plus a styled 404 page, `/sitemap.xml` and `/robots.txt`.

## Design

- Minimal, premium corporate look: white surfaces, navy `#111827`, off-white `#F1F5F9`, accent blue `#2563EB`, border grey `#D1D5DB`.
- Inter via `next/font` (self-hosted at build time).
- No image assets: all visual structure is typography, layout, colour and CSS-drawn grid backdrops.
- Scroll reveals use Framer Motion and are disabled automatically for `prefers-reduced-motion`.
- Each case study follows the same eight-part structure: Overview, Problem, Solution, Contribution, Architecture, Technical decisions, Validation, Reflection.

## Project structure

```
app/                 Routes, layout, global styles, icon, sitemap and robots
components/
  home/              Home page sections
  layout/            Header, Footer, Container
  projects/          Case study shell, section subnav, project cards
  ui/                Buttons, badges, headings, prose, reveal, print/copy helpers
content/             Typed, single-source content (site, navigation, experience,
                     projects, research, skills, achievements)
```

All copy lives in `content/*.ts`; edit there to update pages.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start
```

## Environment

Set the public site URL for canonical metadata, Open Graph URLs, `sitemap.xml` and `robots.txt`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

If unset, it falls back to `http://localhost:3000` (see `content/site.ts`).

## Deployment (GitHub Pages)

The site is deployed as a static export to GitHub Pages at
`https://ak141204.github.io/ak-portfolio/` by
`.github/workflows/deploy.yml` on every push to `main`.

- `next.config.ts` uses `output: "export"`, `trailingSlash: true`, and
  `basePath: process.env.PAGES_BASE_PATH` (set by `actions/configure-pages`
  to `/ak-portfolio`; unset locally so `npm run dev` serves from `/`).
- `NEXT_PUBLIC_SITE_URL` is set in the workflow to the Pages URL so
  metadata, `sitemap.xml` and `robots.txt` use the production domain.
- Repository setting: **Settings → Pages → Build and deployment → Source**
  must be set to **GitHub Actions**.
- `npm run build` writes the static site to `out/`.

## Resume PDF

The `/resume` page is a printable HTML resume. The **Print / Save as PDF** button calls `window.print()`, and a print stylesheet hides the site header, footer, page header and CTA panels while avoiding page breaks inside entries.

## Content accuracy

Portfolio content is intentionally limited to verifiable facts from Aditya's resume and project work:

- Dentsu Global Services is presented only as **Incoming · January 2027** (six-month internship + job opportunity).
- Corridor Finance is presented as a hackathon team project with individual contributions listed separately.
- INCOWO 2026 is described as a research paper **accepted and presented** — not as a proceedings or journal publication.
- Smart India Hackathon 2024 is listed without additional claims.
