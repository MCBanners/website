# Cloudflare Pages Deployment

This project is configured for static Cloudflare Pages deployment with Nuxt 4.

## Recommended Pages settings

```text
Build command: pnpm run generate
Build output directory: .output/public
Node.js version: 22.24.0 (selected by the repository `.nvmrc`; also configure `NODE_VERSION=22.24.0` in Pages if the build image does not honor it)
pnpm version: 12.30.1 (selected by `packageManager`; configure `PNPM_VERSION=12.30.1` in Pages if needed)
```

## Environment variables

```text
NUXT_PUBLIC_MCBANNERS_API_BASE=https://api.mcbanners.com
```

## Local Cloudflare preview

```bash
pnpm run preview:cloudflare
```

## Direct deploy with Wrangler

```bash
pnpm run deploy:cloudflare
```

## Why static generation?

The website is a static shell that calls the MCBanners API from the browser for validation, saving, and banner image generation. Static generation avoids a persistent SSR worker and lets Cloudflare serve pages from the edge CDN.

The app prerenders the two public product routes:

```text
/
/builder
```

Legacy setup URLs (`/resources`, `/authors`, and `/servers`) are redirected to `/` by Nuxt route rules.
