# Regulator Next.js Website

A multipage Next.js website for Regulator, ready for GitHub and Vercel.

## Included pages

- Home
- Vape
  - Classic Collection
  - Inspired Collection
- Concentrates
- Live Resin
- Disposables
- Store Finder
- Sitemap and robots routes
- 21+ age gate


## Logo

Place your official Regulator logo here:

```txt
public/brand/regulator-logo.svg
```

The site already includes a placeholder SVG at that path so the header and footer render immediately. Replace it with your real SVG using the same file name.

If your logo is a PNG instead, upload it here:

```txt
public/brand/regulator-logo.png
```

Then update this line in `lib/site.ts`:

```ts
logoPath: '/brand/regulator-logo.png'
```

Use SVG when possible. It will stay crisp on signs, retina screens, and giant hero sections without getting crunchy.

## Product image uploads

Upload square 1:1 product artwork into these folders:

```txt
public/products/classic/Classic-01.png
public/products/inspired/Inspired-01.png
public/products/live-resin/Live Resin-01.png
public/products/disposables/Disposables-01.png
public/products/concentrates/Concentrates-01.png
```

The galleries read the folder contents during the Next.js build and automatically display supported image files:

- `.png`
- `.jpg`
- `.jpeg`
- `.webp`
- `.avif`

After uploading new product images, commit and redeploy on Vercel.

## Store finder

Edit store data in:

```txt
lib/site.ts
```

Look for the `stores` array. Add or remove locations there.

## Domain setup

Update the production URL in:

```txt
lib/site.ts
```

Change:

```ts
url: 'https://goregulator.com'
```

Then Vercel will use that for metadata, sitemap, robots, and canonical URLs.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Vercel

1. Push this folder to GitHub.
2. Import the repo into Vercel.
3. Keep the default Next.js settings.
4. Add your domain.
5. Redeploy after adding product images.
