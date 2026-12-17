# Zonity Website

Static visual gateway for Zonity (`zonity.in`), deployed as a Cloudflare Worker.

The marketing site is **not** the product app. It explains the idea briefly, shows a services map, and sends people to WhatsApp for interest.

## Surface split

| Surface | Role |
|---|---|
| `zonity.in` (this repo) | Brand gateway, diagrams, services map, outbound WhatsApp links |
| WhatsApp `wa.me/918310880446` | Soft interest / D2C contact (Join / Become a provider prefilled messages) |
| `app.zonited.com` (future) | Login, Zonity membership, per-zone enabled vs grayed services |

## Brand references

Source-of-truth brand files live under [`brand/`](brand/):

- [`brand/zonity-brand-colors.md`](brand/zonity-brand-colors.md) — colour palette and usage rules
- [`brand/logos/`](brand/logos/) — circular and square logo masters
- [`brand/diagrams/`](brand/diagrams/) — Zonity concept diagrams

Web-served copies:

| Use | Path |
|---|---|
| Header / seal mark | `assets/brand/zon-symbol-sm.png` (512px, from `~/zonity/logos/Symbol_Circle.png`) |
| Wordmark | `assets/brand/zonity-wordmark.png` |
| Favicons | `assets/brand/favicon-16.png`, `favicon-32.png` |
| OG / Twitter share | `assets/brand/og-share.jpg` (1200×630) |
| Zonity diagram | `assets/zonity-diagram.webp` (+ `.jpg` fallback) |
| Apple touch icon | `assets/brand/apple-touch-icon.png` |
| WhatsApp mark | `assets/brand/whatsapp.svg` |
| Hero boards | `assets/hero/neighborhood-board.jpg`, `commercial-board.jpg` |

Core colours: burgundy `#7F1D3D`, fresh sage `#83AD8B`, warm cream `#FFF9F1`, espresso text `#3B2C2C`, deep sage `#496D50`.

## Deploy with Cloudflare Workers

`wrangler.jsonc` serves this repository as static assets and attaches `zonity.in`. The zone must already be on the same Cloudflare account. A CNAME already on `zonity.in` blocks the custom domain.

1. Push this repository to GitHub.
2. In Cloudflare, go to **Workers & Pages** → **Create** → **GitHub**, and select this repository.
3. Set the Worker name to `zonity-website`, the production branch to `main`, leave the build command empty, and set the deploy command to `npx wrangler deploy`.
4. The Worker name must match `name` in `wrangler.jsonc`.

## Local preview

```bash
make serve
```

Binds to all interfaces (`0.0.0.0:8000`), so you can open `http://localhost:8000` on this machine, or `http://<your-LAN-IP>:8000` from a phone on the same Wi‑Fi. The serve target prints the LAN URL when it starts.

## Publish a Zonapp developer kit

Check out the `appliance-code` revision you want to distribute in the adjacent
`../appliance-code` directory. Install its kit build dependencies with Node.js
22 or newer, then stage a new version from the website checkout.

```sh
npm ci --prefix ../appliance-code/services/controlplane-ui
make stage-app-kit KIT_VERSION=1.0.1
```

The target uses `shasum` to stage the archive and checksum under
`downloads/zonapp-kit/<version>/`. For each update, choose a new version directory
and update the links and version on `developers/index.html`. Commit the page and
both files in the website PR and record the `appliance-code` commit in the PR
description. The normal Cloudflare deploy publishes the reviewed files.

## Improvements backlog

Incremental next work (visual clarity, less prose, hygiene) is tracked in [`IMPROVEMENTS.md`](IMPROVEMENTS.md). Work through steps over multiple sessions; do not treat it as a single ship.

## Site direction

- Single homepage: Zonity intro → WhatsApp tiles → How it works → Services map.
- Primary exits: two WhatsApp tiles — **Join a Zonity** and **Become a provider**.
- Services section: **Services you may use or offer** — Within your Zonity; From providers outside your Zonity; Across Zonities on the platform.
- Zonity is the platform and the community.

WhatsApp prefilled messages:

- Residents: `Hi, I would like to learn more about joining a Zonity.`
- Partners: `Hi, I would like to register interest as a partner / operator / vendor for Zonity.`

## Search and sharing metadata

Canonical URL: `https://zonity.in/`. Keep OG/Twitter descriptions aligned with the gateway positioning when editing them.
