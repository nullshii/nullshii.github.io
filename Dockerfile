# syntax=docker/dockerfile:1

# ---------- builder: install deps, build and prerender the static site ----------
FROM node:24-alpine AS builder
WORKDIR /app
RUN npm install -g pnpm@12.25.1

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile

COPY . .

# Public origin used for canonical/hreflang/sitemap; analytics token is optional.
ARG SITE_URL=https://nullshii.github.io
ARG VITE_CF_BEACON_TOKEN=
ENV SITE_URL=${SITE_URL} VITE_CF_BEACON_TOKEN=${VITE_CF_BEACON_TOKEN}
RUN pnpm build

# ---------- runner: nginx serving dist/, TLS switched on when certificates exist ----------
FROM nginx:1.29-alpine AS runner

ENV SERVER_NAME=localhost \
    TLS_CERT_DIR=""

COPY docker/nginx/conf.d/ /etc/nginx/conf.d/
COPY docker/nginx/snippets/ /etc/nginx/snippets/
COPY docker/nginx/tls/ /etc/nginx/tls/
COPY --chmod=755 docker/nginx/40-enable-tls.sh /docker-entrypoint.d/40-enable-tls.sh
COPY --from=builder /app/dist /usr/share/nginx/html

RUN mkdir -p /var/www/certbot

EXPOSE 80 443
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
