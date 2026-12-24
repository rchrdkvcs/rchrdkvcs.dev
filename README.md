# rchrdkvcs.dev

Personal portfolio. Fully static site built with [Astro](https://astro.build) and Tailwind CSS. All content lives in this repo as Markdown/JSON: no CMS, no server.

## Development

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static output in dist/
pnpm preview   # serve dist/
pnpm check     # type-check .astro/.ts files and content schemas
pnpm lint      # oxlint
pnpm format    # oxfmt (does not support .astro files yet)
```

## Editing content

| What               | Where                                  |
| ------------------ | -------------------------------------- |
| Name, bio, socials | `src/content/profile.json`             |
| Avatar             | `src/assets/avatar.png`                |
| Skills             | `src/content/skills.json`              |
| Projects           | `src/content/projects/<slug>.md`       |
| Experiences        | `src/content/experiences/<company>.md` |

Schemas are defined in `src/content.config.ts`. The build fails if a frontmatter field is missing or invalid.

### Project

The file name is the URL slug (`/projects/<slug>/`). The Markdown body is the project page.

```md
---
name: "My Project"
description: "One-line summary shown on cards."
cover: "./images/my-project-1.png" # optional, screenshot shown in project lists
icon: "./icons/my-project.svg" # optional, the project's logo
glyph: "pixelarticons:terminal-sharp" # optional, icon shown when there is no logo
tags: ["Astro", "TypeScript"]
github: "https://github.com/..." # optional
demo: "https://..." # optional
order: 3 # lower comes first; the home page shows the first 5
draft: false # optional, true hides the project
---

## Overview

Images go in `src/content/projects/images/` and are optimised at build time:

![Screenshot](./images/my-project-1.png)
```

### Experience

```md
---
company: "Acme"
role: "Developer"
logo: "./logos/acme.png" # optional, file in src/content/experiences/logos/
startDate: "2024-01-01"
endDate: "2025-06-30" # omit for a current position
volunteer: true # optional, shows a "Volunteer" badge
---

- What I did there
```

Experiences are sorted automatically: current positions first, then by most recent end date. Durations of current positions are recomputed in the browser, so they stay accurate between deployments.

### Certification

Add an entry to `src/content/certifications.json`. The fields from `date` onwards are optional and shown only when set; `url` adds the "View certificate" link.

```json
{
  "id": "acme",
  "name": "Acme",
  "title": "Certified developer",
  "description": "What the certificate covers.",
  "glyph": "pixel/medal",
  "date": "2026-01-15",
  "expires": "2029-01-15",
  "score": { "value": 850, "max": 1000 },
  "url": "https://..."
}
```

### Profile

`profile.json` also accepts optional recruiter-facing fields, shown in the hero only when set:

```json
{
  "location": "Paris, France",
  "availability": "Open to new opportunities",
  "resume": "/resume.pdf"
}
```

For `resume`, drop the PDF in `public/` and reference it from the site root.

### Skill

Skills are shown in the order they appear in `skills.json`. Every icon on the site is pixel art and comes from one of two places:

- `pixelarticons:<name>`: the [Pixelarticons](https://icon-sets.iconify.design/pixelarticons/) set, for interface icons and project glyphs. Use sizes that are multiples of 12px so pixels stay sharp.
- `pixel/<name>`: drawn as text in `scripts/pixel-icons.mjs`, mostly for technology logos. Edit the drawing, then run `pnpm icons`. The 16-pixel ones are sharp at 16, 32, 48px and so on.

```json
{
  "id": "astro",
  "label": "Astro",
  "icon": "pixel/astro",
  "description": "Building fast content sites with Astro."
}
```

## Deployment

Hosted on Azure Static Web Apps. The workflow in `.github/workflows/` builds the site and uploads `dist/` on every push to `main`, and pull requests get a preview environment.

`public/staticwebapp.config.json` holds the hosting rules: long-lived cache headers for hashed assets and the custom 404 page.

## Migrating from Directus

`scripts/migrate-from-directus.mjs` is the one-shot script that produced the current content from the old Directus backend. Re-running it overwrites the generated files:

```bash
pnpm migrate:directus                      # reads through the old site's /api proxy
DIRECTUS_TOKEN=xxx pnpm migrate:directus   # reads Directus directly
```
