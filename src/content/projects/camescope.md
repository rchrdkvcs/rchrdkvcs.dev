---
name: "Camescope"
description: "A WebRTC tool for esports broadcasts: players share their camera from a link, and the production team gets every feed in OBS as a browser source."
cover: "./images/camescope-1.webp"
glyph: "pixelarticons:webcam"
tags: ["AdonisJS", "Vue", "Inertia.js", "WebRTC", "mediasoup", "Socket.IO"]
github: "https://github.com/rchrdkvcs/camescope"
order: 8
---

## Context

During online tournaments, casters want player cameras on stream. Asking every player to set up streaming software does not scale. With Camescope, a player opens a link, allows the camera, and the feed shows up in OBS.

![Player page sharing a camera, with a QR code to join from a phone](./images/camescope-1.webp)

## What's inside

- **Player page**: a camera preview, a button to go live, and a QR code to continue on a phone
- **Admin panel**: the list of live rooms, and a click to choose which one is on air
- **OBS overlays**: two pages to add as browser sources, one with rows of cameras at the bottom, one with a column on the left

![Overlay with five live cameras along the bottom of the frame](./images/camescope-2.webp)

When the admin switches rooms, the overlays drop the old feeds and pick up the new ones without a reload. A REST API also stores tournament sessions and camera layouts as JSON, but the interface does not use it yet.

## One upload per player

Video goes through a mediasoup SFU instead of peer-to-peer connections. Each player uploads one stream, and the server forwards it to every overlay that needs it.

```text
player A --+                       +--> /obs
player B --+--> mediasoup (SFU) ---+
player C --+                       +--> /program
```

Socket.IO carries the signaling. TURN credentials come from Cloudflare and are cached for an hour, with public STUN servers as a fallback.

![Alternative overlay with the same cameras stacked on the left](./images/camescope-3.webp)

## Stack

AdonisJS 6, Inertia.js, Vue 3, Nuxt UI, mediasoup, Socket.IO, Lucid with PostgreSQL, and a Docker image that exposes the UDP range used for media.
