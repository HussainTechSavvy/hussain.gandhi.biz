<div align="center">

<img src="docs/favicon.svg" alt="" height="64">

# hussain.gandhi.biz

Personal site of Hussain Gandhi — DevOps Engineer working on Kubernetes, Terraform/Terragrunt, GitOps and observability.

[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-deployed-15803d?style=flat-square&logo=github)](https://hussain.gandhi.biz)

</div>

## Overview

A single-page site built with plain HTML, CSS and a small amount of JavaScript. There is no
framework, bundler or runtime dependency: `docs/` is deployed to GitHub Pages exactly as it is
in the repository.

- **Content first.** Everything is readable and navigable with JavaScript disabled; scripts only
  add enhancements (mobile menu, current-section indicator, copy-email button).
- **Light and dark themes** follow the operating-system preference.
- **Accessible.** Semantic landmarks and headings, a working skip link, visible focus, 44px touch
  targets, `prefers-reduced-motion` and forced-colors support. Targets WCAG 2.2 AA.
- **Fast.** About 110 KB total on first load, two self-hosted fonts, no third-party requests.
- **Discoverable.** Canonical URL, Open Graph/Twitter cards, `ProfilePage` structured data,
  sitemap, robots.txt and a custom 404 page.

## Project structure

```
.
├── docs/                      # Deployed site (GitHub Pages source: main → /docs)
│   ├── index.html             # The page
│   ├── 404.html               # Not-found page (uses root-relative URLs)
│   ├── style.css              # Design tokens, layout and components
│   ├── script.js              # Progressive enhancements
│   ├── fonts/                 # Self-hosted IBM Plex Sans (variable) + Plex Mono, Latin subset, OFL
│   ├── profile.webp           # Portrait (288px) + profile-176.webp for small screens
│   ├── og-image.png           # 1200×630 social preview
│   ├── hussain-gandhi-resume.pdf  # Résumé, built from tools/resume.html
│   ├── favicon.svg, apple-touch-icon.png
│   ├── robots.txt, sitemap.xml, CNAME, .nojekyll
├── tools/
│   ├── generate-sitemap.sh    # Rebuilds docs/sitemap.xml with git-based <lastmod>
│   ├── og-image.html          # Source for docs/og-image.png
│   └── resume.html            # Source for the résumé PDF (`npm run resume`, needs WeasyPrint)
├── package.json               # Dev-only lint tooling (not used by the deployed site)
└── README.md
```

## Design system

All tokens live at the top of `docs/style.css`.

| Area | Decision |
|------|----------|
| Typography | IBM Plex Sans (variable, 100–700) for text, IBM Plex Mono for metadata such as dates and labels. Fluid type scale from `--text-xs` to `--text-display`. |
| Colour | Neutral greys with one green accent (`#15803d` light / `#4ade80` dark). Every text token meets WCAG AA (≥ 4.5:1) on the page background in both themes. |
| Spacing | 4px-based scale (`--space-1` … `--space-8`) plus a fluid `--space-section`. |
| Layout | 72rem container. From 56rem, sections use a two-column grid with a sticky heading column. |
| Breakpoints | Mobile first: 40rem (640px), 56rem (896px), 72rem (1152px). |
| Components | Buttons (default, primary, large), tags, project cards, timeline, definition-list "facts", contact channels. Class names follow BEM (`block__element--modifier`). |
| Motion | Only for state changes (hover, menu open), 120–200ms ease-out; all motion is disabled under `prefers-reduced-motion`. No scroll-triggered reveals, so content is never hidden while it loads. |

## Local development

No build step. Serve `docs/` with any static server:

```bash
python3 -m http.server 8000 --directory docs   # or: npm run serve
```

Then open <http://localhost:8000>.

### Linting

Optional, and requires Node.js 20+:

```bash
npm install
npm run lint        # html-validate, stylelint, eslint
```

### Sitemap

```bash
./tools/generate-sitemap.sh   # or: npm run sitemap
```

### Social preview image

`docs/og-image.png` is a screenshot of `tools/og-image.html`. After editing the template, regenerate it with:

```bash
npx playwright install chromium   # first time only
npx playwright screenshot --viewport-size=1200,630 --wait-for-timeout=500 \
  "file://$PWD/tools/og-image.html" docs/og-image.png
```

## Deployment

GitHub Pages serves the `docs/` folder of the `main` branch (Settings → Pages → *Deploy from a
branch* → `main` / `/docs`). `docs/.nojekyll` skips the Jekyll build, because the site is already
static. The custom domain is set by `docs/CNAME`.

```bash
git push origin main
```

GitHub Pages caches responses for 10 minutes, so changes can take that long to appear.
