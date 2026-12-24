---
name: "Talks"
description: "My presentation manager, built on Slidev: every talk lives in one repository, shares one visual identity and is published with its PDF."
cover: "./images/talks-1.webp"
glyph: "pixelarticons:presentation-sharp"
tags: ["Slidev", "Vue", "TypeScript", "UnoCSS", "Azure Static Web Apps"]
github: "https://github.com/rchrdkvcs/talks"
demo: "https://talks.rchrdkvcs.dev"
order: 9
---

![Archive page listing the published talks](./images/talks-1.webp)

## Context

I present projects at school and prepare course material. Each talk used to start from a copy of the previous folder, and the styles drifted a little every time. Talks keeps all my presentations in one repository, with a shared design and one set of commands to write, check and publish them.

## What's inside

- One folder per talk, with its own slides, components and media
- A shared identity: one idea per slide, progressive reveals, a paper background and an animated ASCII texture
- A command line tool to create, run, validate, build and export talks
- An archive page generated from the talks, with a link to the slides and a PDF for each one

```bash
npm run new -- my-talk --title "My Talk" --lang en --template conference
npm run dev -- my-talk
npm run validate
npm run build
```

![Slide from the Openlink pitch](./images/talks-2.webp)

The title, date, event and status of a talk live in the frontmatter of its slides. The catalog, the README files and the archive page are all generated from it, and only talks marked as ready are published.

![Cover of the cliprr talk](./images/talks-3.webp)

## Seven small apps behind one site

Each talk is built as a separate single-page application under its own path. A link to `/openlink/3` must open the third slide, although no such file exists. Azure Static Web Apps accepts only one global fallback, and its rewrite rules also apply to files that do exist. The build therefore lists the real files of each talk first, then sends every other path to that talk's `index.html`.

```json
{
  "routes": [
    { "route": "/openlink/assets/*" },
    { "route": "/openlink/*", "rewrite": "/openlink/index.html" }
  ]
}
```

![Slide from a course about deploying an API at four scales](./images/talks-4.webp)

## Stack

Slidev, Vue, TypeScript, UnoCSS and Playwright for the PDF export. The site moved from a Cloudflare Worker to Azure Static Web Apps in December 2026.
