---
name: "CloudCost"
description: "A cloud server comparison tool that stores plans from five providers in one format and ranks them by the resources you get for the price."
cover: "./images/cloudcost-1.webp"
glyph: "pixelarticons:cloud"
tags: ["AdonisJS", "Nuxt", "TypeScript", "PostgreSQL", "Tuyau", "Bun"]
github: "https://github.com/rchrdkvcs/cloudcost"
order: 16
draft: true
---

![Comparison form with CPU, memory, provider and region choices](./images/cloudcost-1.webp)

## Context

Comparing cloud servers usually means one browser tab per provider, each with its own units and naming. CloudCost puts the plans in one database, so you choose a CPU and memory size and see the offers side by side. It was a team project with two other developers.

## What's inside

- A form to choose vCPU, memory, providers and regions
- A recommendation table with the best plan from each provider
- A details page with the remaining plans, sortable by any column and printable to PDF
- Accounts with registration and login

![Best plan per provider, with the recommended one highlighted](./images/cloudcost-2.webp)

## One format for five price lists

A command, `node ace sync:pricing`, imports plans from AWS, Azure, Scaleway, DigitalOcean and Hetzner. Each API describes its servers differently, so every provider has its own fetcher that maps the response to a common `cloud_plans` table. AWS and Azure only give hourly prices here, so the monthly price is computed over 730 hours.

The ranking is a short formula that runs locally, with no external service:

```ts
score = (plan.cpu + plan.ramGb) / plan.priceMonthly
```

The best score wins for each provider, then providers are sorted by that same score. It ignores storage and bandwidth, but the result is predictable and easy to check.

![Sortable table of the other matching plans](./images/cloudcost-3.webp)

## Stack

AdonisJS 6 and PostgreSQL for the API, Nuxt 4 with Nuxt UI for the frontend, and Tuyau for typed calls between the two. The monorepo uses Bun workspaces and started from my own starter kit, Aduxt.
