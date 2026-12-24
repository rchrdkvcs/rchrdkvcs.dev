---
name: "Unbanned"
description: "A ban appeal platform for Discord communities: banned members ask for a review, and the moderation team discusses and decides it in one place."
cover: "./images/unbanned-1.webp"
icon: "./icons/unbanned.svg"
tags: ["AdonisJS", "Vue 3", "Inertia.js", "TypeScript", "Discord", "PostgreSQL", "Docker"]
order: 3
---

## Context

A banned Discord member has no built-in way to ask for a second look. Appeals land in private messages or in forms that nobody follows up. Unbanned gives each community a proper process, tied to its Discord roles, so nobody has to create another account.

![Review queue with claimed, unclaimed and overdue appeals](./images/unbanned-1.webp)

## What's inside

- A review queue with waiting times, member history and overdue appeals
- Claims, so two reviewers do not handle the same appeal; they lapse after 30 minutes without activity
- One page per appeal: the ban, earlier sanctions, internal notes and the decision
- Response templates, staff notifications on Discord and statistics
- Warnings imported from other moderation bots

![Appeal page with the member's request, the ban details and the decision panel](./images/unbanned-2.webp)

Every decision comes with a written answer for the member. Internal notes and the name of the moderator who banned them stay with the staff.

![Decision dialog with the public response to the member](./images/unbanned-3.webp)

## Deciding is not unbanning

Accepting an appeal and lifting the ban are two separate records. Discord can be down or refuse the call, and that must not undo a decision. The unban is queued in PostgreSQL in the same transaction as the decision, then a worker runs it and retries:

```text
decision + unban job   (one transaction)
        |
        v
     worker -> Discord -> ban lifted
        ^         |
        +- retry -+
```

It also means there is no extra queue server to run.

![Banned member writing an appeal](./images/unbanned-4.webp)

## Stack

AdonisJS 7, Inertia.js, Vue 3, TypeScript, Tailwind CSS 4, shadcn-vue, discord.js and PostgreSQL. It ships as a Docker image, with unit, functional and browser tests.
