---
name: "Via"
description: "An open-source terminal for Windows, macOS and Linux, with spaces and split views, an encrypted vault for SSH hosts, and a built-in SFTP explorer."
cover: "./images/via-1.webp"
icon: "./icons/via.svg"
tags: ["Tauri", "Rust", "Vue", "TypeScript", "xterm.js", "SSH", "Open Source"]
github: "https://github.com/rchrdkvcs/via-terminal"
order: 1
---

## Context

I spend my days moving between local shells and remote servers. Most terminals leave SSH to a config file, and most SSH clients feel like admin panels. Via puts both in one window: a sidebar for the sessions, a vault for the servers.

![Split view with htop over SSH on the left and a local test run on the right](./images/via-1.webp)

## What's inside

- Local shells in a native PTY, including WSL and Git Bash on Windows
- Spaces, folders and pinned tabs that come back asleep after a restart
- Split views of two to four tabs
- A command bar to open a shell or a saved host, or connect to `user@host:port`
- A vault for hosts, identities, keys and known fingerprints
- Signed in-app updates, distributed through GitHub Releases

![SFTP explorer docked beside an SSH terminal, with an upload in progress](./images/via-2.webp)

Docked beside a terminal, the remote explorer shares its SSH connection. It transfers files and folders, changes permissions, and opens text files in an editor.

![Vault listing the saved hosts with their account and tags](./images/via-3.webp)

## Owning the SSH connection

Via first drove the system OpenSSH inside a PTY. That made host key checks, saved passwords and clean reconnections impossible to show in the interface, so I replaced it with an embedded client built on `russh`. The trade-off is documented in an ADR: Via never reads `~/.ssh`, and features such as ProxyJump are not available yet.

Saving a remote file follows the same caution. Via writes a temporary file, checks its mode and owner, then replaces the original atomically. If the server cannot guarantee that, it refuses to save and keeps the draft.

![Command bar searching hosts and open tabs over a split view](./images/via-4.webp)

## Stack

Tauri 2 and Rust (`russh`, `portable-pty`, OS keychain), Vue 3, TypeScript, Pinia, xterm.js, CodeMirror and Tailwind CSS 4. TypeScript types for the IPC layer are generated from the Rust structs.
