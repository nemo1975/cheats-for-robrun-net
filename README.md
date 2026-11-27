# ROB RUN Cheats

Marketing site for [cheatsforrobrun.net](https://cheatsforrobrun.net) — listed ROB RUN overlay tools for the Steam Windows PC client.

ROB RUN is Kefir’s free-to-play crime sandbox. Steam Early Access opened on 4 November 2026 for Windows PC. Players rob, patrol, chase, and crew up in Looty Bay, with weekly server wipes. This site documents the current vendor listing for that PC client only.

## What the listing covers

Features are taken from the live product page. The site does not invent modules, anti-cheat status, or “undetected” claims.

- Player ESP — nameplates, role, notoriety, side (criminal / police), distance, on foot or in a vehicle
- Soft aim — optional assist with FOV, smoothness, bone selection, and police / crew filters
- Chase markers — speed, driver or passenger state, hot zones
- World markers — stores, banks, hideouts, police stations, and escape routes
- Loot marker ESP — cash, safe, contraband, and chest filters
- 2D radar — side color coding
- Overlay and config — stream-proof overlay, combat mode, colors, panic key, saveable configs

Farming bots and unattended automation are **not** listed.

## Plans

| Plan | Price | Term |
| --- | --- | --- |
| Monthly | $35 USD | 30 days (P30D) |
| Lifetime | $150 USD | P99Y |

Both plans use the same listed feature set. Checkout goes through `/go/` (vendor redirect). Re-check the [status](https://cheatsforrobrun.net/status/) page after every ROB RUN client update.

## Game context (for editors)

Use this when writing or translating copy. Do not present it as a product guarantee.

- Platform: Windows 10 / 11, 64-bit, via Steam Early Access.
- Play: criminals and police, heists, vehicle chases, clans, and notoriety in Looty Bay.
- Site languages: English, German, French, Spanish, Portuguese, Russian, Japanese, Korean, Simplified Chinese, Traditional Chinese, Hebrew, Turkish, Arabic, Vietnamese, Polish.
- Weekly server wipes reset in-game progress. That is separate from product compatibility.
- Compatibility is patch-dependent. This site does not name a bypass or promise an undetected build.

Support: [support@cheatsforrobrun.net](mailto:support@cheatsforrobrun.net)

## Stack

Astro 7, Tailwind CSS 4, Starwind UI. Static output with Cloudflare Pages / Wrangler worker for SEO edge redirects.

## Local

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

```bash
npm run build
npm start
```

`npm run build` rebuilds locale dictionaries, generates responsive WebP screenshots, prunes unused images, finalizes the sitemap, and runs IndexNow when configured.

## Useful paths

| Path | Purpose |
| --- | --- |
| `/` | Home — features, guides, updates |
| `/store/` | Product, screenshots, monthly vs lifetime |
| `/features/` | Module list |
| `/status/` | Compatibility notes after patches |
| `/setup/` / `/pc/` | Windows PC setup |
| `/esp/` `/aim/` `/flight/` `/radar/` `/nodes/` `/world/` | Feature guides |
| `/blog/` `/forum/` `/faq/` | Guides, Q&A, FAQ |
| `/go/` | Checkout redirect (not indexed) |

Copy and SEO titles live in `src/i18n/en.ts`, `src/config/pageSeo.ts`, and `public/locales/`. Screenshots are ranked in `src/data/screenshots.ts`. Checkout targets are in `src/config/checkout-redirects.mjs`.

## Deploy

- **Cloudflare Pages / Wrangler:** `wrangler.jsonc` serves `dist/` through `workers/seo-edge.js`.
- **Nixpacks / Node host:** `nixpacks.toml` runs `npm ci`, `npm run build`, then `npm start`.
- After go-live, submit `https://cheatsforrobrun.net/sitemap.xml` in Search Console. See [docs/search-console.md](docs/search-console.md).

## License

Site source is for the cheatsforrobrun.net project. ROB RUN and Steam are trademarks of their owners. This repository is not affiliated with Kefir.
