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
put it in `public/images/work/<folder>/` with a descriptive kebab-case name (e.g. `hotel-dore-logo.webp`)
and reference it in `src/data/projects.ts`.

- Keep images at most 1600 px wide and convert them to WebP. Never put raw PNG, PSD, PDF or PPTX
  files in `public/`; they are published with the site. The raw originals are kept outside the
  repo in `../teha-source-files/`.
- Every gallery image needs a small `name.thumb.webp` next to it (640 px wide). Grids load the
  thumbnail, and the lightbox opens the full image.
- Group a project's images with `sections` (each with a title), and add videos with `videos`
  (720 px MP4 files in `public/images/work/videos/`, each with a `-poster.webp`).

## Deploying

`npm run build` outputs a static site in `dist/`. `public/_redirects` makes page links like
`/work/le-scent-website` work on Netlify; on other hosts, configure a fallback to `index.html`.
