---
name: "Luminar"
description: "A desktop app that turns your monitors into adjustable soft lights for streaming, and keeps the light bars out of OBS captures on Windows."
cover: "./images/luminar-1.webp"
glyph: "pixelarticons:lightbulb-on"
tags: ["Tauri", "Rust", "Vue", "TypeScript", "Windows", "Streaming"]
github: "https://github.com/rchrdkvcs/luminar"
order: 13
---

## Context

I had no LED panel for streaming, but I did have four screens. Luminar draws a light bar on each monitor, so the panel itself lights your face while the stream sees nothing.

![Settings window with four monitors and a warm light bar on the right edge of screen 2](./images/luminar-1.webp)

## What's inside

- One bar per monitor, with its own edge, thickness, length, offset and softness
- Color temperature in kelvin with a green to magenta tint, like a camera's white balance, or a free color
- An intensity per screen and a master intensity
- Named presets, reachable from the tray icon
- Global shortcuts to toggle the light or cut everything at once
- A pixel shift every 45 seconds and an auto-off timer to protect the panel

![Light bar drawn over the desktop, above the settings window](./images/luminar-2.webp)

## One transparent window per screen

Each monitor gets a single full-screen window: transparent, always on top and click-through. The bar inside it is plain CSS, so moving a slider never resizes a system window. On Windows, `WDA_EXCLUDEFROMCAPTURE` hides it from OBS. macOS and Linux builds exist, but without that exclusion.

Screens do not emit light linearly, so the intensity slider is gamma corrected:

```ts
const level = (light.intensity / 100) * (master / 100);
const scale = Math.pow(clamp(level, 0, 1), 1 / 2.2);
```

The settings preview uses the same geometry and color math as the overlay, so it shows what the monitor will display.

![Global settings: capture exclusion, pixel shift, auto-off timer and shortcuts](./images/luminar-3.webp)

## Stack

Tauri 2 and Rust with direct Win32 calls, Vue 3, TypeScript, Tailwind CSS 4 and shadcn-vue. The overlay is a single HTML file with no framework. GitHub Actions builds the installers for each release.
