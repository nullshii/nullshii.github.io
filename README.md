# Fuad Mammadov — portfolio

[![CI](https://github.com/nullshii/nullshii.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/nullshii/nullshii.github.io/actions/workflows/ci.yml)

Personal portfolio site in English, Azerbaijani and Russian. Built with **Vite + React + TypeScript + Tailwind CSS v4** and prerendered to static HTML: each language gets its own page (`/en/`, `/az/`, `/ru/`), which React then hydrates in the browser.

- **Tests:** Vitest + Testing Library (unit and component), Playwright (E2E) with axe-core accessibility checks, and Lighthouse CI requiring ≥ 0.95 in every category.
- **Delivery:** GitHub Actions runs lint, type-check, unit tests, build, E2E and Lighthouse, then deploys to GitHub Pages and pushes a Docker image to GHCR.
- **Self-hosting:** a multi-stage Dockerfile (node builder → nginx runner) and `compose.yaml`, with an optional Let's Encrypt TLS profile.

## Quick start

Requirements: Node ≥ 22 and pnpm 12 (`npm i -g pnpm`).

```sh
pnpm install
pnpm dev            # http://localhost:5173/en/  (also /az/, /ru/)
```

| Command          | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm dev`       | Vite dev server with hot reload                                       |
| `pnpm build`     | Client build → SSR bundle → prerender into `dist/`                    |
| `pnpm preview`   | Serve `dist/` on http://localhost:4173                                |
| `pnpm lint`      | ESLint                                                                |
| `pnpm typecheck` | TypeScript, no emit                                                   |
| `pnpm test`      | Vitest unit and component tests                                       |
| `pnpm test:e2e`  | Playwright E2E + axe against the built site (`pnpm build` first)      |
| `pnpm lhci`      | Lighthouse CI against the built site                                  |
| `pnpm og`        | Re-render `public/og.png` (run after changing name, title or colours) |

First time running E2E locally: `pnpm exec playwright install chromium`.

## Editing content

Text lives in data files, not in components:

| File                        | Contents                                                  |
| --------------------------- | --------------------------------------------------------- |
| `src/content/profile.ts`    | Name, headline, location, About, education, languages     |
| `src/content/experience.ts` | Experience timeline                                       |
| `src/content/projects.ts`   | Project cards (`featured: true` shows them first, larger) |
| `src/content/skills.ts`     | Grouped skills (no ratings)                               |
| `src/i18n/ui.ts`            | Navigation, headings, buttons, meta title/description     |

Each string has `en`, `az` and `ru` values. Drafts that still need a native speaker's check are marked `TODO(review)`. The unit tests check that every language has the same keys and the same number of paragraphs and bullets.

**Accent colour:** change `--accent` in `src/index.css`. The darker `--accent-strong` used for text is derived from it with `color-mix()`, so light mode keeps WCAG AA contrast. The axe tests catch any colour that fails.

**Screenshots:** put an image in `public/projects/` and set `screenshot: '/projects/<file>'` on the project.

## Configuration

| Variable               | Where                                          | Default                      |
| ---------------------- | ---------------------------------------------- | ---------------------------- |
| `SITE_URL`             | build env / Actions variable `SITE_URL`        | `https://nullshii.github.io` |
| `VITE_CF_BEACON_TOKEN` | build env / Actions variable `CF_BEACON_TOKEN` | empty → analytics off        |

`SITE_URL` feeds the canonical URLs, hreflang, sitemap and Open Graph tags. Change it when the site moves to its own domain.

**Analytics:** Cloudflare Web Analytics, which sets no cookies (so no consent banner). In the Cloudflare dashboard, go to Analytics & Logs → Web Analytics → Add a site, enter the domain, and copy the token from the JS snippet. Then add it as a GitHub Actions **variable** named `CF_BEACON_TOKEN`. With no token, no analytics script is added.

## Deploying to GitHub Pages

1. Create the repository `nullshii/nullshii.github.io` and push `main`.
2. Under Settings → Pages → Build and deployment, set Source to **GitHub Actions**.
3. Each push to `main` runs CI and, if every check passes, deploys `dist/`.

The `docker` job also pushes `ghcr.io/nullshii/portfolio:latest` and a `:sha-xxxxxxx` tag.

## Docker

```sh
docker compose up --build -d     # http://localhost:8080/
docker compose down
```

- `Dockerfile` stage `builder` (node:24-alpine + pnpm) runs `pnpm build`. Stage `runner` (nginx:alpine) serves `dist/` with gzip, long-lived caching for hashed assets, security headers, a `/healthz` endpoint and `404.html`.
- Build args: `SITE_URL`, `VITE_CF_BEACON_TOKEN`. Set them in a `.env` file next to `compose.yaml` (see `.env.example`).
- Ports: `HTTP_PORT` (default 8080) and `HTTPS_PORT` (default 8443).

### Self-hosting with TLS (later)

nginx serves plain HTTP until certificates exist. At startup, `docker/nginx/40-enable-tls.sh` checks for `/etc/letsencrypt/live/$SERVER_NAME/`. If certificates are there, it turns on the HTTPS server, redirects port 80 to HTTPS (except ACME challenges and `/healthz`), and reloads nginx every 12 hours to pick up renewed certificates.

On the server, with DNS for the domain pointing at it:

```sh
# .env
SITE_URL=https://example.com
SERVER_NAME=example.com
HTTP_PORT=80
HTTPS_PORT=443
```

```sh
docker compose up -d --build                       # HTTP only, serves ACME challenges
docker compose --profile tls run --rm certbot certonly \
  --webroot -w /var/www/certbot -d example.com \
  --email you@example.com --agree-tos --no-eff-email
docker compose restart web                         # HTTPS now on
docker compose --profile tls up -d                 # certbot renews every 12 h
```

To deploy from GHCR instead of building on the server: `docker compose pull web && docker compose up -d --no-build`.

## Project layout

```
src/
  App.tsx, components/      UI (one component per section)
  content/                  editable content data
  i18n/                     locales + UI strings
  lib/                      theme, SEO/head builders, formatting (all unit-tested)
  entry-client.tsx          hydrates the prerendered page
  entry-server.tsx          renderToString per locale
scripts/prerender.ts        writes dist/{en,az,ru}/index.html, redirect, 404, sitemap, robots
scripts/og-image.ts         renders public/og.png
e2e/                        Playwright specs (site behaviour + axe)
docker/nginx/               nginx config, TLS templates, entrypoint hook
```
