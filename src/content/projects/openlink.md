---
name: "Openlink"
description: "A self-hosted link manager for people and teams: short links on your own domains, QR codes, smart routing and analytics that never profile visitors."
cover: "./images/openlink-2.webp"
icon: "./icons/openlink.svg"
tags: ["Laravel", "Vue 3", "TypeScript", "Inertia.js", "PostgreSQL", "Redis", "Docker"]
github: "https://github.com/rchrdkvcs/openlink"
demo: "https://opnlnk.app"
order: 2
---

## Context

Short links end up on posters, menus and newsletters, where they are hard to replace. I wanted a tool that a team can host itself, so the domains, the links and the visit data stay in its hands. Openlink is open source under the MIT license and ships as a Docker image for AMD64 and ARM64.

![Links list with folders, tags, custom domains and visit counts](./images/openlink-1.webp)

## What's inside

- Workspaces with four roles, folders, tags, and CSV import and export
- Links that can be scheduled, expire, ask for a password or stop after a number of visits
- Smart Routing: ordered conditions and weighted split tests, with a preview before saving
- A revision history for each link, where restoring adds a new revision
- An HTTP API, signed webhooks and weekly summary emails

![Thirty days of visits and QR scans for a workspace](./images/openlink-2.webp)

The QR studio does more than draw a code. It renders the export, decodes it again on the server and checks that the text still matches, so a design that no longer scans is caught before printing.

![QR code studio with the style panel and a live preview](./images/openlink-3.webp)

## Counting visits without following people

My first version aggregated visits in a queued job, and recorded nothing on servers without a worker. Openlink now stores one row per visit, written after the redirect has been sent:

```text
request -> resolve the link -> redirect -> response sent
                                              |
                                              +-> insert one event
```

Unique visitors are counted from a hash whose salt changes every day, so nobody can be followed from one day to the next. Split tests use the same hash.

![Workspace domains with their verification status](./images/openlink-4.webp)

## Stack

Laravel 13 on Octane and FrankenPHP, Inertia.js, Vue 3, TypeScript, Tailwind CSS 4, PostgreSQL and Redis.
