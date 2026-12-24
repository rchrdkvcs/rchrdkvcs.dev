---
name: "SoundVault"
description: "A web catalogue where music producers publish and discover VST plugins and presets, with a Vue frontend and an AdonisJS API."
cover: "./images/soundvault-1.webp"
icon: "./icons/soundvault.png"
tags: ["Vue", "AdonisJS", "TypeScript", "PostgreSQL", "Pinia", "Tailwind CSS"]
github: "https://github.com/rchrdkvcs/soundvault.cloud"
order: 14
---

![Plugin gallery with search, category filters and sorting](./images/soundvault-1.webp)

## Context

Music producers collect plugins and presets from many different places. SoundVault is a single catalogue where they can publish their own and find what others have made. The frontend and the API live in two separate repositories.

## What's inside

- An explore page and a gallery with search, categories, a free filter and sorting
- A four-step form to publish a plugin, with its cover, screenshots, demo track and files
- User profiles, and favorites stored in the browser
- Free and paid listings, with discounted prices. Payment itself is not implemented

![Explore page of the catalogue](./images/soundvault-2.webp)

## Handling uploads

A listing can carry several kinds of files, so the API checks each one by extension and size: up to 50 MB for the plugin, 20 MB for the demo track, 10 MB for presets and 5 MB for the cover. A cover is required, along with a plugin file or at least one preset. Files go through AdonisJS Drive, which keeps the storage location out of the application code.

Prices are stored in cents to avoid rounding problems, and the list endpoint handles search, filters, sorting and pagination on the server.

![Publishing form for a new plugin](./images/soundvault-3.webp)

## Stack

Vue 3, Vite, Pinia and Tailwind CSS 4 for the frontend, with a small set of components written for the project. The API runs on AdonisJS 6 and PostgreSQL, uses access tokens for authentication and has a Swagger UI reference.
