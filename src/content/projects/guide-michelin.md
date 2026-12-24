---
name: "Guide Michelin"
description: "An unofficial redesign of the Guide Michelin website, built with Nuxt during a one-week student hackathon."
cover: "./images/guide-michelin-1.webp"
glyph: "pixel/chef-hat"
tags: ["Nuxt", "Vue", "TypeScript", "Nuxt UI", "Tailwind CSS"]
github: "https://github.com/rchrdkvcs/guide.michelin.com"
demo: "https://michelin.rchrdkvcs.dev"
order: 11
---

![Restaurant listing filtered on three-star restaurants](./images/guide-michelin-1.webp)

## Context

This is an unofficial exercise, not affiliated with Michelin. During a one-week student hackathon in April 2026, the brief was to rethink the digital experience of the Guide Michelin: a tool people use every day to choose a table or plan a trip, instead of a list they check once a year. I built it with a teammate. The name, logo, texts and photos belong to their owners.

## What's inside

- Restaurants and hotels with search, filters and sorting
- A page per restaurant with photos, address, cuisine and opening hours
- "Aventures", which groups restaurants by region and city as postcards
- "L'échappée", a loyalty program concept where each visit earns points, stamps and rewards

![Restaurant page](./images/guide-michelin-2.webp)

The account page and the loyalty program are prototypes running on sample data. The booking button only links to the booking service of each restaurant.

![Home page](./images/guide-michelin-3.webp)

## A real dataset without a database

I wanted the prototype to run on real content. The repository ships a snapshot of 3,051 restaurants in France as JSON Lines files. The Nuxt server reads each file once, keeps it in memory and exposes it through a small API with filters and pagination.

```bash
curl "localhost:3000/api/restaurants?stars=3&sort=stars"
```

The adventure pages come from the same data: regions and cities are counted from the restaurants, and each postcard uses a photo from one of them. For a one-week project, that meant no database to set up and nothing to seed.

## Stack

Nuxt 4, Vue, TypeScript, Nuxt UI 4, Nuxt Image and Tailwind CSS 4, with Oxlint and Oxfmt.
