---
name: "Gitify"
description: "A web app that finds open-source projects and issues matching your level and languages, and scores how well each project welcomes newcomers."
cover: "./images/gitify-1.webp"
icon: "./icons/gitify.svg"
tags: ["AdonisJS", "Vue 3", "Inertia.js", "TypeScript", "PostgreSQL", "Azure"]
github: "https://github.com/rchrdkvcs/gitify"
demo: "https://gitify.rchrdkvcs.dev"
order: 12
---

![Catalogue sorted by how well each project welcomes newcomers](./images/gitify-1.webp)

## Context

Finding a first open-source contribution is hard. GitHub search returns thousands of repositories and says little about which ones actually answer newcomers. Gitify helps you pick a project, then an issue. It began as a team project with two other developers, and I have since rebuilt it as a single application with a new interface. The site is in French.

## What's inside

- A public catalogue filtered by language, topic, level and welcome score
- A feed of open issues across all projects, without the ones already linked to a pull request
- Project pages with the README, contribution guide, issues, contributors and activity
- GitHub sign-in to keep favorites and answer four questions that set your default filters

![Project page of Astro with its welcome score and activity](./images/gitify-2.webp)

## Scoring how a project welcomes newcomers

A "good first issue" label means little if nobody replies. Each project gets a score out of 100, built from five signals:

```text
Time to first response       25
External PRs merged          20
Free "good first issues"     20
Maintainer activity          20
Contribution guide           15
```

A missing signal does not count as zero. The score is computed again on what is known and marked as an estimate, and below half of the total weight nothing is shown.

![Issue feed filtered on TypeScript, most starred repositories first](./images/gitify-3.webp)

## Never waiting for GitHub

Pages are served from PostgreSQL, and expired searches are refreshed in the background. An advisory lock keeps two processes from running the same import, and when GitHub fails or the quota runs out, the previous results stay online.

![Home page with its animated commit graph](./images/gitify-4.webp)

## Stack

AdonisJS 7, Inertia.js, Vue 3, TypeScript, Nuxt UI and Tailwind CSS 4, with PostgreSQL and the GitHub GraphQL and REST APIs. Tests run on Japa. It ships as a Docker image, deployed on Azure Container Apps.
