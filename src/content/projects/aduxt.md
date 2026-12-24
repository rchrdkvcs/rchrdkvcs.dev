---
name: "Aduxt"
description: "A command-line tool that creates a monorepo with an AdonisJS API, a Nuxt frontend and a PostgreSQL setup, ready to start with Bun."
cover: "./images/aduxt-1.webp"
glyph: "pixelarticons:terminal-sharp"
tags: ["AdonisJS", "Nuxt", "TypeScript", "Bun", "CLI", "Open Source"]
github: "https://github.com/rchrdkvcs/create-aduxt"
demo: "https://www.npmjs.com/package/create-aduxt"
order: 10
---

![Creating a project with npm create aduxt](./images/aduxt-1.webp)

## Context

I often start projects with the same base: an AdonisJS API, a Nuxt frontend and PostgreSQL. Connecting them by hand takes time and is the same work every time. I put that base in a template and published it on npm. The first version of Gitify started from it.

## What's inside

You need Bun installed, then two commands:

```bash
npm create aduxt@latest my-app
cd my-app && bun dev
```

The result is a monorepo with both apps:

```text
my-app/
├── apps/
│   ├── api/            AdonisJS 6, Lucid, auth config
│   └── web/            Nuxt 4, Nuxt UI, Tailwind CSS 4
├── compose.dev.yaml    PostgreSQL for development
└── package.json        Bun workspaces
```

The API comes with session and access token guards already configured. The user model, migrations and login routes are left to each project.

## A small CLI

The tool is one JavaScript file with no dependencies. It copies the template, creates the `.env` files from their examples and runs `bun install`. Since the template is a plain folder in the repository, updating the starter means editing a normal project. Publishing a GitHub release sets the version and pushes the package to npm.

## Stack

Node.js for the CLI, Bun for the generated workspace. The template uses AdonisJS 6, Nuxt 4, Nuxt UI 4, Tailwind CSS 4, PostgreSQL and Docker Compose.
