# Teha Creation — website

React + TypeScript site for Teha Creation (UI/UX design, web development, graphic design).
Built with Vite, Tailwind CSS v4, Motion and React Router. Light and dark mode included.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Contact form (Formspree)

1. Create a free form at https://formspree.io and copy its ID (the part after `/f/`).
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=yourid`.
3. Restart `npm run dev` (or rebuild). On your host (Netlify, Vercel…) add the same variable.

Until an ID is set, the form opens the visitor's email app addressed to the studio instead.

## Where to edit content

| What | File |
| --- | --- |
| Email, phone, WhatsApp, location, Behance, stats, tools | `src/data/site.ts` |
| The three services, offerings, process, values, FAQ | `src/data/services.ts` |
| Portfolio projects (text, images, links) | `src/data/projects.ts` |
| Colours, fonts, light/dark palette | `src/index.css` |
| Logo (vector redraw of the TC mark) | `src/components/Logo.tsx`, `public/favicon.svg` |

## Images

All images live in `public/images` (already resized and converted to WebP). To add a new project image,
put it in `public/images/work/<project>/` and reference it in `src/data/projects.ts`.

## Deploying

`npm run build` outputs a static site in `dist/`. `public/_redirects` makes page links like
`/work/le-scent-website` work on Netlify; on other hosts, configure a fallback to `index.html`.
