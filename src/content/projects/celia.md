---
name: "Celia Extension"
description: "A browser extension that corrects and translates text with a local AI model through Ollama, from its popup or directly on any page."
cover: "./images/celia-1.webp"
icon: "./icons/celia.svg"
tags: ["WXT", "Vue", "TypeScript", "Nuxt UI", "Tailwind CSS", "Ollama"]
github: "https://github.com/rchrdkvcs/celia-extension"
order: 18
draft: true
---

## Context

Fixing a sentence or translating a paragraph often means pasting it into an online service. Celia does both with a model running on your own machine through Ollama, so by default the text stays there.

![Popup views: a corrected text, a translation and the settings](./images/celia-1.webp)

## What's inside

- Spelling and grammar correction for French, with six styles from casual to literary
- Translation between ten languages
- A bubble that appears when you select text on a page
- Settings for the default languages and the bubble, with a check that Ollama is reachable

![Selection bubble correcting a paragraph on a web page](./images/celia-2.webp)

## Correcting text in place

The bubble can replace the selected text with the result. In a form field, changing the value is not enough: frameworks such as Vue or React only notice an edit when the browser reports one. Celia writes the new text, then sends the events a real edit would trigger:

```ts
el.value = val.substring(0, start) + newText + val.substring(end)
el.dispatchEvent(new Event('input', { bubbles: true }))
el.dispatchEvent(new Event('change', { bubbles: true }))
```

The bubble lives in a shadow root, which keeps the styles of the page and the extension apart. Requests to the model go through the background script, so the popup and the bubble share the same code.

![Popup with a French draft ready to be corrected](./images/celia-3.webp)

## Stack

WXT, Vue 3, TypeScript, Nuxt UI 4 and Tailwind CSS 4, with builds for Chrome and Firefox. The model is reached through Ollama's OpenAI-compatible API, and its address and name are set at build time.
