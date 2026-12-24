---
name: "Ox Lib Reskin"
description: "A redesigned interface for ox_lib, a UI library for FiveM servers: menus, dialogs, notifications and progress bars, installed by replacing one folder."
cover: "./images/ox-lib-reskin-1.webp"
glyph: "pixelarticons:gamepad-sharp"
tags: ["React", "TypeScript", "Mantine", "Vite", "FiveM"]
github: "https://github.com/rchrdkvcs/ox-lib-reskin"
order: 17
---

## Context

ox_lib gives FiveM scripts a shared set of interface components, so servers that rely on it tend to look alike. This project restyles the whole set without touching the scripts that call it. Some per-call options, such as notification position, give way to one consistent look.

![List menu, radial menu, progress bar, notification and key hint on a dark backdrop](./images/ox-lib-reskin-1.webp)

## What's inside

- List, context and radial menus
- Input and alert dialogs
- Notifications, progress bar and progress circle
- Skill check and key hints

They share dark translucent panels, rounded corners and a single orange accent.

![Garage context menu with vehicle details on hover and stacked notifications](./images/ox-lib-reskin-2.webp)

## A drop-in build

The game displays this interface as a web page and talks to it through messages. The reskin keeps the same message names and data, which is why only the front end has to be replaced. Server owners are not always developers, so the compiled `build` folder is committed to the repository:

```text
1. Download the latest release
2. Replace the build folder of ox_lib with the new one
3. Restart the server
```

Versions 1.0.1 and 1.0.2 fixed long menus running off the screen. They now stop at 60% of the window height and scroll.

![Input dialog with text, select, number, time, slider and checkbox fields](./images/ox-lib-reskin-3.webp)

## Stack

React 18, TypeScript, Mantine 5, Framer Motion and Vite. In development, the page runs in a normal browser with a drawer that triggers each component with sample data, so I can work on it without starting the game.
