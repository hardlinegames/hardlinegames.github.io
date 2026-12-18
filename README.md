# hardlinegames.github.io

The official website of **Hardline Games**, a game development publisher.
Built with [SvelteKit](https://sveltejs.dev) and deployed to GitHub Pages with GitHub Actions.

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # static site in build/
npm run preview   # preview the production build
npm run check     # svelte-check
```

## Project structure

```
.github/workflows/deploy.yml   Build and deploy to GitHub Pages on push to main
src/
  app.css                      Global styles (colors, typography, buttons, prose)
  app.html                     HTML shell and font links
  content/news/*.md            News posts written in Markdown
  lib/
    news.js                    Loads and parses the Markdown news posts
    games.js                   Game and product data
    components/                Nav, Footer, Logo, NewsCard, GameArt
  routes/
    +page.svelte               Home
    news/                      News list and /news/[slug] article pages
    games/                     Games list and /games/[slug] detail pages
    studio/                    About Hardline Games and Hardline Central
static/
  images/                      Hero and game images
  favicon.png                  Site icon
outlaws/seized/                Existing Outlaws: Seized campaign pages
scripts/copy-legacy.mjs        Copies outlaws/ to static/outlaws before the build
```

## Write a news post

Create a new Markdown file in `src/content/news/`. The file name is the URL slug:
`src/content/news/donote-v6-out-now.md` becomes `/news/donote-v6-out-now/`.

Posts are sorted by `date` (newest first). The newest post is the big featured story.

```markdown
---
title: "Donote v6 out now"
date: 2026-12-18
category: Release
excerpt: "One or two sentences for the news cards and search results."
image: "/images/my-image.jpg"
imageAlt: "Short description of the image"
featured: true
---

Normal **Markdown** works here: paragraphs, lists, links, quotes, tables and images.

## A heading

- A list item
- Another list item

![Image caption](/images/another-image.jpg)
```

| Field       | Required | Notes                                                      |
| ----------- | -------- | ---------------------------------------------------------- |
| `title`     | yes      | Headline of the post                                        |
| `date`      | yes      | `YYYY-MM-DD`                                                |
| `category`  | no       | Short label, e.g. `Release`, `Announcement`, `Campaign`     |
| `excerpt`   | no       | Short summary for cards and meta description               |
| `image`     | no       | Path to an image, e.g. `/images/hero.jpg`. Leave empty for a branded gradient placeholder |
| `imageAlt`  | no       | Alt text for the image                                      |
| `featured`  | no       | `true` or `false` (the newest post is always shown large)    |

Put images in `static/images/` and reference them as `/images/<file>`. Images that are
part of the Outlaws: Seized campaign live in `outlaws/seized/images/` and are referenced
as `/outlaws/seized/images/<file>`. You can also use absolute paths such as `/games/donote/`
in links and images.

## Add or edit a game

Edit the `games` array in `src/lib/games.js`. Each entry has a slug (URL), title, studio,
status, tagline, excerpt, description paragraphs, image, facts and an optional link.
If `image` is empty, the site draws a branded typographic card instead.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`:

1. Install dependencies with `npm install --no-audit --no-fund`
2. Build the static site into `build/`
3. Upload the artifact and deploy it to GitHub Pages

In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
The site is published at <https://hardlinegames.github.io/>.

The site is built for a user/organization page at the domain root. If you later add a
custom domain, set it under **Settings → Pages → Custom domain**.

## Notes

- The old `outlaws/seized/` pages stay where they are. The build script copies them to
  `static/outlaws/` (ignored by git) so the build includes them at the same URLs
  (for example `/outlaws/seized/act-of-revenge.html`). `npm run dev` serves them too
  after the first build.
- Fonts are loaded from Google Fonts in `src/app.html`.
