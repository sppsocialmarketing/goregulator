# Regulator

A bold, editorial-streetwear website for Regulator, a Washington State cannabis brand. Built with Next.js for GitHub and Vercel.

## Local development

Requirements: Node.js 22–24 and npm 10 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Before pushing changes, run:

```bash
npm test
npm run build
```

## Add product artwork

Use square 1:1 PNG, JPG, or WebP images. Keep artwork optimized for the web, ideally under 1 MB.

Upload each image into the matching folder:

```text
public/products/classic/Classic-01.png
public/products/inspired/Inspired-01.png
public/products/live-resin/Live Resin-01.png
public/products/disposables/Disposables-01.png
public/products/concentrates/Concentrates-01.png
```

Then add an entry to the `products` manifest in `lib/products.ts`. The manifest controls the displayed name, collection, image path, alt text, and ordering. Vercel cannot discover newly uploaded public files at runtime, so both steps are required.

Example:

```ts
{
  id: 'classic-01',
  name: 'Classic 01',
  collection: 'classic',
  image: '/products/classic/Classic-01.png',
  alt: 'Classic 01 Regulator vape package artwork'
}
```

The Inspired and Disposables artwork supplied with the project is already registered.

## Edit store listings

Retailer records live in `lib/stores.ts`. Set `status` to `verified` only after confirming that the retailer carries Regulator. Records marked `demo` are visibly labeled “Directory example” and are never presented as confirmed stockists.

## Deploy with GitHub and Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Keep the detected Next.js framework settings and run the deployment.
4. Add your production domain in Vercel, then update `site.url` in `lib/site.ts` if it differs from `https://goregulator.com`.

The site does not require environment variables, a database, or API keys.

## Content map

- `app/` — routes, SEO metadata, sitemap, and global layout
- `components/` — reusable interface sections and interactive controls
- `lib/products.ts` — product artwork manifest
- `lib/stores.ts` — searchable Washington retailer records
- `lib/site.ts` — navigation and canonical website details
- `public/products/` — square product artwork
- `tests/` — component and content-contract tests
