# The Narratives Media — Website

Enterprise-grade website for The Narratives Media, a strategic communications & narrative intelligence company.

**Stack:** Next.js 15 · TypeScript · Tailwind CSS · Framer Motion

## Run locally

```bash
npm install   # already done if node_modules exists
npm run dev   # http://localhost:3000
```

## Production

```bash
npm run build
npm start
```

## Structure

- `app/` — routes: Home, About, Services, Solutions, Industries, Case Studies, Insights, Contact, Privacy, Terms (+ sitemap & robots)
- `components/` — Header, Footer, HeroVisual (animated influence network), DashboardPreview (Campaign OS mock), WorkflowTimeline, cards, motion utilities
- `lib/data.ts` — all site content (services, solutions, case studies, testimonials, insights, stats) — edit copy here

## Notes

- Fonts (Inter + Playfair Display) load from Google Fonts at runtime
- Contact form is front-end only; wire `components/ContactForm.tsx` to your backend/CRM
- All pages prerender as static content; verified with `next build` (0 errors)
