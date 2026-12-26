# TODO

Followup ideas for `cbendel.me`. Not commitments — just captured so they don't get lost.

## Subdomains to spin up

### `software.cbendel.me` — software consulting / web dev site

**Name decided: `software.cbendel.me`.** Not listed on the root index until it exists.

Pitch page for freelance software work, aimed at small local businesses and any inbound from friends-of-friends. Goals:

- Short value prop ("I build websites and small custom software for local businesses").
- A few example services / packages (landing page, full site, internal tooling, automation).
- Light portfolio — 2–4 past projects with one-line outcomes.
- Contact form or just a `mailto:` + scheduling link.
- Local SEO basics: clear city/region in copy, `LocalBusiness` JSON-LD, an `og:` image, a sitemap.

Separate Astro repo so the marketing copy and analytics live on their own deploy cycle.

Once live: add an entry to `projects` in `src/pages/index.astro` with `href: "https://software.cbendel.me"`.

### `blog.cbendel.me` — writing

Capturing the idea before it evaporates. Not sure I'll actually write — but if the urge hits:

- Astro Content Collections + MDX, or just plain Markdown.
- RSS feed from day one.
- No comments, no newsletter signup, no tracking.
- Subdomain so it can be killed without touching the root site.

## Root site polish (this repo)

- Put the LinkedIn link (linkedin.com/in/chrisbendel) back in the contact list once the profile is on again.
- Add `og:image` meta + a basic open-graph card (1200x630 PNG in `public/`).
- Add a `humans.txt` and/or `/.well-known/` niceties.
- Add `software.` and `blog.` to the list when they exist.
- Consider a tiny "now" line ("currently: ____") sourced from a single file so it's a 10-second update.

## New sections to add to index

Inline TODOs already live in `src/pages/index.astro` for these — duplicating here so they don't get lost:

### Open source contributions

Capture meaningful upstream PRs / issues (not drive-by typo fixes). Seed list:

- [LightZone](https://github.com/ktgw0316/LightZone) — RAW photo editor.
- More TBD — actively look for projects to contribute to.

### Services / Consulting

Independent / freelance software work aimed at local businesses. Long-term home is `software.cbendel.me` (its own repo, see above). On this page, just link out — don't duplicate the pitch.

Need to figure out the actual plan first: target customer, offering shape, pricing, lead source.

## Deployment

- Wire `cbendel.me` apex to Cloudflare Pages.
- Set up automatic preview deploys on PRs.
- Confirm DNS for `photos.`, `opencourts.` siblings is unaffected by Pages config.
