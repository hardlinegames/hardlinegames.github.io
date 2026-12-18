---
title: "Donote v6 out now"
date: 2026-12-18
category: Release
excerpt: "The idea workspace for game developers gets a major update. Donote v6 is available now for macOS."
image: "/images/games/donote-aurora.webp"
imageAlt: "Aurora over a mountain valley, a sample image from Donote"
featured: true
---

**Donote v6 is out now.** It is the biggest update to our idea workspace for game developers so far, and it is available for macOS on Apple Silicon and Intel.

Donote is built by **Hardline Central** and published by **Hardline Games**. It gives you one calm place to collect ideas, connect them and turn them into something you can build.

## What is new in v6

- **Boards** — a free canvas with pan and zoom, a minimap, auto-fit on first open, connections between cards and an inspector.
- **Notes, text blocks and checklists** — colorful sticky notes, text tiles and interactive checklists with progress.
- **Builders in original quality** — import images from a file dialog or drag and drop. Donote copies the original file byte for byte into the media folder. A lightbox with zoom up to 500%, a 1:1 view and a download button is included.
- **Idea Finder** — six game-dev building blocks: genre, world, core mechanic, twist, look and feel, and challenge. Reroll single blocks or all of them, save ideas, and keep them as notes with pitch, pressure and think questions.
- **Templates and demo content** — a sample board, a sample game concept, a level concept, a mechanics lab and an idea sprint.
- **Themes and personalization** — five themes (Midnight, Paper, Nebula, Forest, Gloom), accent colors, canvas patterns, corner radius, density, font family and font size.
- **Undo, redo and autosave** — every change is saved locally and automatically. Saving writes atomically to the last storage location.

## 100% offline

Donote sends no network requests. It uses no content and no cloud. Your workspace lives on your Mac, and the desktop app can close the storage location over IPC before the window closes.

## Get Donote

Downloads for Apple Silicon (`arm64`) and Intel (`x64`) are on the [Donote GitHub releases page](https://github.com/hardlinegames/donote/releases).

> **Note:** The builds are not signed and not notarized. On the first start, macOS will block the app. Open **System Settings → Privacy & Security** and click **Open Anyway**. You can also run `xattr -dr com.apple.quarantine /Applications/Donote.app` in Terminal.

Donote is an internal project of Hardline Games. Read more about the app on the [Donote page](/games/donote/).
