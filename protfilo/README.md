# Oussama El Boukhari — Portfolio

Full-stack developer & security engineer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **Framer Motion**.

## Structure

- `src/data/resume.tsx` — Centralized portfolio content (bio, projects, grouped skills, experience/education, contact links)
- `src/app/` — Next.js App Router layout, SEO metadata, dynamic Open Graph image (`opengraph-image.tsx`), homepage, and `/api/contact`
- `src/components/` — Reusable UI primitives (`ui/`), motion components (`magicui/`), and portfolio sections

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run typecheck
npm run build
```

## Contact Form (Resend)

Set `RESEND_API_KEY` (and optionally `RESEND_FROM_EMAIL`) in Vercel Environment Variables to send messages directly from `/api/contact`. Without `RESEND_API_KEY`, the form automatically offers a pre-filled `mailto:` fallback.
