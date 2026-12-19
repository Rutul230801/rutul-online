# rutul.online

Portfolio of Rutul Patel — AI Engineer & Data Scientist. Live at **https://rutul.online**.

## Stack

- **Next.js 14** (App Router, static export) · **TypeScript** (strict) · **Tailwind CSS**
- **Framer Motion** for navigation transitions; section reveals use CSS scroll-driven animation (no JS needed, content always visible)
- **Geist** font, **Lucide** icons
- Hosted on **GitHub Pages**, deployed by GitHub Actions on every push to `main`

## Edit content

All text lives in [`src/data/content.ts`](src/data/content.ts). Change it, commit, push — the site rebuilds in about a minute.

- Add your GitHub: set `site.github` to your profile URL (links appear automatically).
- Add a project link: set `href` in `featured.links`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build      # static site in ./out
```

## Structure

```
src/
  app/          layout (SEO metadata, JSON-LD), page, sitemap, robots, 404
  components/   one component per section + Reveal / SectionHeading / LinkOrNote
  data/         content.ts — every string on the site
public/         CNAME (rutul.online), favicon
.github/        deploy workflow
```

## Notes

- The contact form opens the visitor's email app with the message filled in (GitHub Pages has no server). To receive messages directly, point the form at a service such as Formspree.
- Accessibility: semantic landmarks, skip link, visible focus, 44px touch targets, reduced-motion support.

## Redesign (Dec 2026) — quick reference

- **Content:** everything is in `src/data/content.ts`. Case studies are the `projects` array; each one becomes `/projects/<slug>/`.
- **Photo / GitHub / booking link:** set `site.portrait`, `site.github`, `site.booking` in `content.ts`.
- **Testimonials / writing:** add real entries to `testimonials` / `writing` — the sections stay hidden while empty.
- **Contact form:** create a Formspree (or similar) form, then in GitHub → Settings → Secrets and variables → Actions → Variables add `FORM_ENDPOINT` = the form URL. Without it, the form opens the visitor's email app.
- **Résumé:** replace `public/Rutul-Patel-Resume.pdf`.
- **Social image:** `python scripts/make-og-image.py`.
