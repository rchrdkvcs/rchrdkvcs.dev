---
name: "Inlinea"
description: "Website of Inlinea, an independent design and web development studio in Rennes: a static Astro site with an animated WebGL hero."
cover: "./images/inlinea-1.webp"
icon: "./icons/inlinea.svg"
tags: ["Astro", "TypeScript", "Tailwind CSS", "WebGL", "Azure Static Web Apps"]
github: "https://github.com/rchrdkvcs/inlinea.fr"
demo: "https://inlinea.fr"
order: 19
---

![Inlinea home page with its animated ribbon background](./images/inlinea-1.webp)

## Context

Inlinea is an independent studio in Rennes working on product design, websites and web applications, and custom business tools. Its site has to explain those three services clearly, rank for local searches and lead visitors to one action: writing an email about their project.

## What's inside

- A home page that presents the three areas of expertise, the way the studio works and an FAQ
- One page per area of expertise, generated from a single list of services
- A studio page, and the same contact panel at the end of every page
- Canonical URLs, a sitemap and a `robots.txt` written as small Astro endpoints

![The three areas of expertise on the home page](./images/inlinea-2.webp)

Each service page keeps the same structure: what it covers, how the work goes, and what the client gets.

![Expertise page about websites and web applications](./images/inlinea-3.webp)

## The animated background

The ribbons behind the hero are a small WebGL fragment shader, written without a library. It is capped at 30 frames per second, stops when the hero leaves the screen or the tab is hidden, stays still when the visitor prefers reduced motion, and has a pause button.

One bug was specific to iPhones: a WebGL canvas on screen switched the display to its extended brightness mode, and the white of the page looked grey. The shader now renders off screen and each frame is copied to a plain sRGB 2D canvas.

![Studio page](./images/inlinea-4.webp)

## Stack

Astro 7, TypeScript, Tailwind CSS 4 and Lucide icons. The output is fully static. It moved from Cloudflare to Azure Static Web Apps in December 2026, deployed by GitHub Actions.
