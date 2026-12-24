---
name: "Hexagone Six"
description: "The website and tools of a French Rainbow Six Siege community: interactive maps, LAN tournaments, player settings and news."
cover: "./images/hexagone6-1.webp"
icon: "./icons/hexagone6.png"
tags: ["Nuxt", "Vue", "TypeScript", "Laravel", "Leaflet", "Tailwind CSS"]
github: "https://github.com/Hexagone6"
demo: "https://hexagone6.fr"
order: 6
---

![Hexagone Six home page](./images/hexagone6-1.webp)

## Context

Hexagone Six is a French-speaking Rainbow Six Siege community that organizes a yearly LAN tournament. I started its website in March 2025 and wrote about three quarters of its commits. The project now covers several applications, developed with another maintainer who leads the LAN platform, the shop and the Discord bot. The repositories are private.

## What's inside

- **HexaCall**: 25 interactive maps with the name of every position, floor by floor
- **QuizzCall** and **RankGuess**: training on those positions, and a game where you guess a player's rank from a clip
- **LAN**: past editions, tournament pages, teams and brackets
- **Pro Settings**: the settings and gear of more than 100 players
- News, a searchable FAQ, coaching and member accounts

![HexaCall: the ground floor of Oregon with its named zones](./images/hexagone6-2.webp)

For the 2026 LAN I also wrote a small AdonisJS service that read teams and matches from Google Sheets and sent map veto links to teams on Discord.

![LAN event page announcing the 2027 edition](./images/hexagone6-3.webp)

## Interactive floor plans with Leaflet

HexaCall uses Leaflet without any geography. Each floor plan is an image placed on a flat coordinate system, and positions are stored as points or polygons on it. Zones are drawn from largest to smallest, so a small room inside a bigger area stays clickable. The other floors load in the background, which makes switching between them immediate. Members can suggest a name for a position and vote on the existing ones.

![Pro Settings: searchable table of players, sensitivity and gear](./images/hexagone6-4.webp)

## One API for several apps

The site began as a Nuxt and AdonisJS monorepo. In June 2026 I split it and ported the backend to Laravel, so that the other applications could share accounts and data.

```text
┌────────────────┐    ┌────────────────┐    ┌────────────────┐
│ Website        │    │ Shop           │    │ LAN platform   │
│ Nuxt           │    │ Nuxt           │    │ Laravel, Vue   │
└───────┬────────┘    └───────┬────────┘    └───────┬────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    │ Shared API        │
                    │ Laravel, Filament │
                    └───────────────────┘
```

## Stack

Nuxt 4, Vue, TypeScript, Pinia Colada, Leaflet, Tailwind CSS 4 and Reka UI for the site. Laravel 13 and Filament for the API.
