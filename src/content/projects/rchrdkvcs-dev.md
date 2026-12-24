---
name: "rchrdkvcs.dev"
description: "This site: a static Astro portfolio where one pixel motif drives the hero, the navigation and every hover, in about 20 KB of hand-written TypeScript."
tags: ["Astro", "TypeScript", "Tailwind CSS 4", "WebGL", "Markdown"]
github: "https://github.com/rchrdkvcs/rchrdkvcs.dev"
demo: "https://rchrdkvcs.dev"
order: 5
cover: "./images/rchrdkvcs-dev-1.webp"
icon: "./icons/rchrdkvcs-dev.svg"
---

![Home page, with the pixel field reacting to the pointer](./images/rchrdkvcs-dev-1.webp)

## Context

This is the site you are reading. It started as a Nuxt application backed by Directus, which was a lot of moving parts for content that changes a few times a year. I moved it to Astro, with the content stored next to the code, then redesigned it around a single idea: the small blue square of my logo.

## What's inside

Projects are Markdown files; my profile, experience and skills are JSON. Astro validates everything against a schema at build time, so a missing field or a broken image path fails the build instead of reaching the page. The output is plain HTML, and every page can be read without JavaScript.

![Project page with its header, links and cover](./images/rchrdkvcs-dev-2.webp)

## One pixel, everywhere

The hero is a WebGL fragment shader that draws a field of squares. Pointer movement is stored in a small heat grid on the CPU and uploaded as a texture, so the shader only has to read one value per cell to know which squares light up.

```glsl
float heat = heatAt(p);
float on = step(hash(id), uReveal * 1.6);
float size = max(s, heat * .85) * on;
float mask = square(fract(p / uCell), size, uCell);
```

The same squares fill buttons on hover, reveal project covers and carry the highlight from one menu item to the next. Page changes use native cross-document view transitions, so there is no client-side router. Visitors who ask for reduced motion get a still version.

![Project list with a preview on hover](./images/rchrdkvcs-dev-3.webp)

## Stack

- Astro 7 with content collections, TypeScript, Tailwind CSS 4
- WebGL and Canvas 2D without a rendering library
- Sätteri for Markdown and Shiki with a custom theme for code
