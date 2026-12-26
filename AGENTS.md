# AGENTS.md

Guidance for AI coding agents working in this repo. Keep it short, keep it accurate, update it when the project changes.

## Project overview

`cbendel.me` is the root landing page for Chris Bendel's personal domain. It is a static Astro site that links out to subdomain projects. There is no backend, no database, no auth — just HTML, CSS, and a tiny amount of Astro templating.

The site is intentionally minimal: monospace type, single column, no JavaScript shipped to the client by default. Resist the urge to add frameworks, animation libraries, analytics, or trackers.

## Subdomain architecture

Each significant project lives at its own subdomain of `cbendel.me`, deployed from its own repo:

- `cbendel.me` — this repo, the root landing page / directory.
- `photos.cbendel.me` — photography site.
- `opencourts.cbendel.me` — opencourts project.
- `software.cbendel.me` — *planned*, software consulting / web development site (not listed on the index).
- `blog.cbendel.me` — *planned*, writing.

When a subdomain project outgrows the umbrella (revenue, branding, etc.) it can graduate to its own apex domain. Until then, the pattern is `<project>.cbendel.me`.

The job of this repo is only to *link* to those subdomains — never to host their content.

## Tech stack

- **Astro 6** — static output, file-based routing under `src/pages/`.
- **pnpm** — pinned in `package.json#packageManager`. Lockfile is `pnpm-lock.yaml`. Use `corepack` so you get the pinned version. Do not switch package managers without an explicit ask.
- **TypeScript** — strict mode via `astro/tsconfigs/strict`.
- **No CSS framework.** Plain CSS scoped to components, with a few global tokens in `src/layouts/Layout.astro`.
- **Deploy target:** Cloudflare Workers static assets, configured in `wrangler.jsonc`. No Astro adapter and no Worker script while the site stays fully static.

## Commands

```sh
pnpm install         # install deps
pnpm dev             # local dev at http://localhost:4321
pnpm build           # build static site to ./dist
pnpm preview         # serve the built site locally
pnpm astro check     # type-check .astro files
```

Node `>=22.12.0` is required (see `package.json#engines`).

## Repo layout

```
src/
  layouts/Layout.astro    # single shared HTML shell, global styles
  pages/index.astro       # the landing page — currently the only route
  camera-art.ts           # ASCII art shown at the bottom of the landing page
public/                   # static assets served as-is at the site root (favicon, etc.)
astro.config.mjs          # Astro config (just the site URL)
wrangler.jsonc            # Cloudflare deploy config
```

There is no `<nav>` while the site is one page. If a second page is added, put one in `Layout.astro` (or a small `Nav.astro` component) so all pages share it.

When adding a page, prefer extending `index.astro` over creating new routes. The site is supposed to fit on one screen.

## Conventions

- **Minimalism over flash.** Don't add gradients, hero animations, or hover effects beyond a plain underline.
- **No client-side JavaScript.** Astro ships zero JS by default — keep it that way. If a future feature genuinely needs JS, justify it before adding.
- **No external CSS or font CDNs.** Use the system sans-serif stack defined in `Layout.astro`.
- **Light theme only.** No dark mode, no theme switcher. Tokens live in `:root` inside `Layout.astro`.
- **Mobile-first CSS.** Base styles target small screens; widen with `@media (min-width: 640px)` and up. Don't write desktop-first rules and then shrink them down.
- **Links to subdomains** should use the full `https://<sub>.cbendel.me` URL, not relative paths.
- **Copy is lowercase and terse.** Section headers are lowercase. Project descriptions are one short sentence.

## Code style

- 2-space indent inside `<script>` / frontmatter; tabs are fine inside `.astro` markup since the starter uses them.
- Prefer single-quote strings in TS, double-quote attributes in HTML.
- Keep component frontmatter (`---` blocks) small. If it grows past ~20 lines, extract data to a sibling `.ts` file.
- CSS variables for tokens live in `:root` inside `Layout.astro`. Don't duplicate hex codes elsewhere.

## What not to do

- Don't add a database, server runtime, or API routes. This site is static.
- Don't add tracking, analytics, or third-party scripts without an explicit request.
- Don't pull in UI libraries (Tailwind, shadcn, MUI, etc.).
- Don't commit `dist/`, `node_modules/`, or env files.
- Don't bump Astro across major versions without checking the migration guide first.

## When you finish a change

1. Run `pnpm astro check` to verify types.
2. Run `pnpm build` to verify it builds clean.
3. Spot-check `pnpm preview` if the change is visual.

That's it — no test suite, no lint runner configured yet. If one is added, list the command here.

## pnpm notes

- `package.json#pnpm.onlyBuiltDependencies` allows `esbuild` and `sharp` to run their install scripts. pnpm 10+ blocks postinstall scripts by default — add packages here if you see "Ignored build scripts" warnings for something Astro/Vite actually needs.
- The lockfile is `pnpm-lock.yaml`. Commit it. Don't regenerate it without reason.
