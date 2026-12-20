# Vien Calderon (vnsannn) - Developer Portfolio

Personal developer portfolio for **Vien Fritzgerald Calderon** (`vnsannn`), a 2nd-year BSIT student at Dalubhasaang Politekniko ng Lungsod ng Baliwag building toward full-stack web development.

## Highlights

- **Dark & light theme:** Warm charcoal and terracotta palette with persisted theme preference and dual-theme Shiki syntax highlighting.
- **Project case studies:** Dedicated MDX write-ups for [OOP Mini Systems (Java)](https://github.com/vnsannn/mini-system) and [OS Concurrency & Scheduling Lab (Python)](https://github.com/vnsannn/python-lab7), complete with static synchronization comparisons and interactive in-browser CLI playgrounds.
- **Technical notes:** `Learning in Public` MDX archive covering coursework, OS concurrency lessons, semantic HTML, and forms.
- **Education & stack matrix:** Coursework timeline paired with authentic brand SVG icons for languages, web tools, and utilities.
- **Contact flow:** Accessible inline validation backed by a 3-layer Astro API endpoint (`src/pages/api/contact.ts` -> `src/services/contactService.ts` -> `src/repositories/mailRepository.ts`) featuring strict Zod validation, honeypot filtering, sliding-window rate limiting, and Resend email delivery (with safe local mock mode).
- **Responsive UX:** Mobile-first navigation drawer, floating mobile back-to-top button, clean URL hash stripping, loading skeletons, route loader bar, and custom `404` page.

## Tech Stack

- **Framework:** Astro 5 (`@astrojs/vercel`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + custom CSS variables
- **Content:** MDX content collections (`zod` schemas)
- **Backend / Email:** Zod `.strict()` schemas + Resend API

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Leave `RESEND_API_KEY` empty in `.env` to keep the contact endpoint in local mock mode. Visit `http://localhost:3000`.

### Scripts

```bash
npm run dev     # Start dev server on port 3000
npm run check   # Run Astro + TypeScript diagnostics
npm run build   # Build production output for Vercel
```

## Project Structure

```text
public/
  favicon.svg
  images/
src/
  components/     # Header, Hero, Projects, Journey, Writing, Contact, Terminal, Footer
  content/        # MDX projects and blog posts
  data/           # Profile, timeline, and skill group metadata
  layouts/        # BaseLayout (theme, scrollspy, hash cleanup, route loader)
  lib/            # Content helpers, rate limiter, tech icons, terminal program specs
  pages/          # Index, 404, blog, projects, and /api/contact endpoint
  repositories/   # Resend and mock mail repositories
  services/       # Contact submission business logic
  styles/         # Global design tokens and prose/loading styles
  types/          # Shared TypeScript and Zod DTO types
```

## Connect

- **GitHub:** https://github.com/vnsannn
- **Facebook:** https://www.facebook.com/vnsannn
- **Email:** viencalderon15@gmail.com

## License

This repository uses a split license:

- **Source code:** Licensed under the [MIT License](./LICENSE).
- **Personal content & brand assets:** **All rights reserved** under [LICENSE-ASSETS](./LICENSE-ASSETS). Portrait photography (`public/images/`), the Folded `V.` mark and favicon (`public/favicon.svg` and inline SVG in `src/components/Header.astro`), personal metadata (`src/data/site.ts`), and original MDX case studies and technical notes (`src/content/`) may not be reused, redistributed, or used to impersonate the author without prior written permission.
