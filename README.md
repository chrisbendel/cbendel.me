# cbendel.me

Root landing page for [cbendel.me](https://cbendel.me). Static Astro site, deployed to Cloudflare Pages.

Each significant project lives at its own subdomain (`photos.cbendel.me`, `opencourts.cbendel.me`, etc.) from its own repo. This repo only owns the root index page.

## Develop

```sh
yarn install
yarn dev      # http://localhost:4321
yarn build    # ./dist
```

Requires Node `>=22.12.0`.

## Structure

```
src/
  layouts/Layout.astro   shared HTML shell + global styles
  pages/index.astro      the landing page
public/                  favicons and static assets
AGENTS.md                guidance for AI coding agents
TODO.md                  followup ideas
```

## Followups

See [TODO.md](./TODO.md).
