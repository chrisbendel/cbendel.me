# TODO

Followup ideas for `cbendel.me`. Not commitments — just captured so they don't get lost.

## Subdomains to spin up

### `work.cbendel.me` — freelance / services site

Pitch page for freelance software work, aimed at small local businesses and any inbound from friends-of-friends. Goals:

- Short value prop ("I build websites and small custom software for local businesses").
- A few example services / packages (landing page, full site, internal tooling, automation).
- Light portfolio — 2–4 past projects with one-line outcomes.
- Contact form or just a `mailto:` + scheduling link.
- Local SEO basics: clear city/region in copy, `LocalBusiness` JSON-LD, an `og:` image, a sitemap.

Naming still TBD. Candidates:

- `work.cbendel.me` — current pick, clean and ambiguous between freelance and product.
- `software.cbendel.me` — descriptive but a little dry.
- `websites.cbendel.me` — narrower, may pigeonhole if scope expands.

Likely a separate Astro repo so the marketing copy and analytics live on their own deploy cycle.

### `blog.cbendel.me` — writing

Capturing the idea before it evaporates. Not sure I'll actually write — but if the urge hits:

- Astro Content Collections + MDX, or just plain Markdown.
- RSS feed from day one.
- No comments, no newsletter signup, no tracking.
- Subdomain so it can be killed without touching the root site.

## Root site polish (this repo)

- Add `og:image` meta + a basic open-graph card (1200x630 PNG in `public/`).
- Add a `humans.txt` and/or `/.well-known/` niceties.
- Once `work.` and `blog.` exist, add them to the project list in `src/pages/index.astro`.
- Consider a tiny "now" line ("currently: ____") sourced from a single file so it's a 10-second update.

## Deployment

- Wire `cbendel.me` apex to Cloudflare Pages.
- Set up automatic preview deploys on PRs.
- Confirm DNS for `photos.`, `opencourts.` siblings is unaffected by Pages config.
