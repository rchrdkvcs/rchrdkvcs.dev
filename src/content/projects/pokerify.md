---
name: "Pokerify"
description: "A REST API prototype for Texas Hold'em, with accounts, tables, betting rounds and a computer player, built with NestJS and MongoDB."
cover: "./images/pokerify-1.webp"
glyph: "pixel/spade"
tags: ["NestJS", "MongoDB", "TypeScript", "JWT", "OpenAPI", "Docker"]
github: "https://github.com/rchrdkvcs/pokerify"
order: 15
draft: true
---

![API reference for the player action endpoint](./images/pokerify-1.webp)

## Context

Pokerify is a backend exercise: model a game of Texas Hold'em as a REST API, with no frontend. Poker suits this well, because a hand has strict phases, a turn order and rules about who can do what.

## What's inside

- Registration and login with JWT, and passwords hashed with bcrypt
- Tables you can create with your own blinds, list, join and leave
- One endpoint for every move: fold, check, call, raise or all-in
- A rule-based computer player that joins when you start a game alone
- An interactive API reference at `/api`

![Table endpoints in the API reference](./images/pokerify-2.webp)

## From the deal to the showdown

Starting a game deals the cards and posts the blinds. Each action then moves the table forward:

```text
PRE_FLOP > FLOP > TURN > RIVER > SHOWDOWN
```

At the showdown, the evaluator goes through the 21 five-card combinations a player can make from seven cards and keeps the best one.

It is still a prototype: saving the state of a hand between requests and ranking every combination correctly are not finished, so it is not ready for full games.

## Stack

NestJS 11 and TypeScript, with Mongoose for MongoDB and class-validator for incoming data. The OpenAPI document is generated from the code and displayed with Scalar. Docker Compose files cover development and production, and a Bruno collection holds ready-made requests.
