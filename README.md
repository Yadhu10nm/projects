# CodeVault — Project Storefront (Frontend-Only React App)

A sleek, frontend-only React + Vite + Tailwind CSS storefront showcasing and selling two full-stack + ML projects:
1. **NammaHomes (House Price Prediction)** — ₹1,999 (discounted from ₹2,500)
2. **CineMatch (AI Movie Recommendation Platform)** — ₹1,799 (discounted from ₹2,199)

Configured for direct static deployment on **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This generates a static bundle in `dist/`.

## Deploying to Cloudflare Pages

### Option A: Direct Upload (Without Git Push)
1. Run `npm run build` locally to generate `dist/`.
2. Open the **Cloudflare Dashboard → Workers & Pages → Create → Pages → Direct Upload** (or run `npx wrangler pages deploy dist`).
3. Upload the `dist/` folder — `public/_headers` and `public/_redirects` are automatically copied into `dist/`.

### Option B: Cloudflare Pages Build Settings
- **Framework preset**: `Vite`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
