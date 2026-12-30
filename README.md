# Ouneeb Ur Rehman - Portfolio (Next.js)

Personal portfolio rebuilt in **Next.js 16 (App Router, TypeScript, static export)** with the look and animations of the Trion dark template. All content is data-driven: edit the files in `src/data/` and the pages update.

## Run locally

```powershell
npm install
npm run dev        # http://localhost:3000
npm run build      # static export into ./out
```

## Where things live

| Path | What |
|---|---|
| `src/data/profile.ts` | Name, contact details, socials, hero slides, service tabs, counters |
| `src/data/projects.ts` | Every project card: text, images, store links, tags, filter categories |
| `src/data/resume.ts` | Experience, education, skills (pie charts), tools |
| `src/app/*` | Routes: `/`, `/projects`, `/portfolio`, `/about`, `/contact` |
| `src/components/*` | Slider, page transition, cursor, counters, pie charts, grid, map, form |
| `public/css/` | Template CSS (plugins, style, dark-style, color) + `custom.css` for your overrides |
| `public/images/projects/` | Project screenshots (800 x 530). SVG files are placeholders to replace |

**Add a project**: append an object to `projects` in `src/data/projects.ts` and drop its images into `public/images/projects/`. It appears on the Projects page, the Portfolio grid and the sidebar automatically.

**Change the accent colour**: find and replace `#F7B90F` in `public/css/color.css` and `public/css/custom.css`.

## How the template effects were ported

| Template (jQuery) | Here |
|---|---|
| AJAX page loader + tile curtain | `UiProvider` + `TransitionLink` + `PageTransition` (CSS transitions, then `router.push`) |
| Swiper 4 sliders | `swiper/react` v14 (`HeroSlider`, `ProjectCard`) |
| Scrollax parallax headers | `ParallaxSection` with Framer Motion `useScroll` |
| countTo counters | `Counters` (requestAnimationFrame + IntersectionObserver) |
| easyPieChart | `PieCharts` (animated SVG rings) |
| Isotope filter grid | `PortfolioGrid` with Framer Motion `layout` animations |
| lightGallery | `Lightbox` (minimal modal) |
| Leaflet map | `react-leaflet`, loaded client-side only |
| Custom cursor (TweenMax) | `Cursor` (rAF lerp) |
| Contact form PHP | `ContactForm` posting to FormSubmit |

## Deploy for free

### Option A: Vercel (recommended, zero config)
1. Push this folder to a GitHub repo.
2. Go to vercel.com, "Add New Project", import the repo, click Deploy.
3. Every push to `main` redeploys. Custom domain is free too.

### Option B: GitHub Pages
1. Push to GitHub. In the repo: Settings -> Pages -> Source: **GitHub Actions**.
2. The included workflow `.github/workflows/deploy-pages.yml` builds and publishes on every push to `main`.
3. If the repo is named `<your-user>.github.io` the site is at the root. Otherwise it is served under `/<repo>/`; the workflow sets `NEXT_PUBLIC_BASE_PATH` automatically.

### Option C: Netlify / Cloudflare Pages
Build command `npm run build`, publish directory `out`.

## Contact form

Messages go through FormSubmit to the address in `src/data/profile.ts`. The first submission triggers a one-time activation email. Click the link in it, otherwise messages are not delivered.

## Still to fill in

See `CONTENT-TODO.md`.
