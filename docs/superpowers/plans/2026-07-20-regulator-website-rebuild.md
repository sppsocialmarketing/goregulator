# Regulator Website Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Regulator as a bold editorial-streetwear, multipage cannabis lifestyle website that deploys cleanly to GitHub and Vercel.

**Architecture:** Use one canonical Next.js App Router tree with typed local product and retailer data, reusable server-rendered presentation components, and small client components only where browser state is required. Product artwork stays in `public/products`, while explicit typed manifests provide deterministic Vercel builds.

**Tech Stack:** Next.js 16, React 19, TypeScript 5.7, CSS, Lucide React, Vitest, Testing Library, jsdom

## Global Constraints

- Preserve user-provided product artwork and normalize it only when its collection is known.
- Use a black and warm-cream foundation with safety-orange and acid-green accents.
- Do not add a database, CMS, map API, geolocation, online ordering, accounts, or analytics.
- Do not make medical or therapeutic claims.
- Keep the complete supplied cannabis disclaimer followed by `WAC 314-55-155(5)`.
- Product images are square 1:1 assets registered explicitly in `lib/products.ts`.
- Support keyboard operation, visible focus, meaningful alt text, adequate contrast, and reduced motion.
- The production build must not depend on secrets.

---

## File Structure

- `app/` owns routes, metadata, global layout, sitemap, robots, and not-found behavior.
- `components/` owns reusable UI; only `AgeGate`, `Header`, `ProductCard`, and `StoreFinder` require client-side behavior.
- `lib/site.ts` owns brand navigation and canonical URL settings.
- `lib/products.ts` owns product types, collection definitions, and artwork manifests.
- `lib/stores.ts` owns retailer types and demonstration/verified status.
- `tests/` owns Vitest component and data tests.
- `public/products/` owns uploaded square product artwork.
- `src/` is removed because it duplicates the canonical application tree.

### Task 1: Canonical project structure and test harness

**Files:**
- Modify: `package.json`
- Modify: `tsconfig.json`
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Delete: `src/app/**`, `src/components/**`, `src/lib/**`

**Interfaces:**
- Produces: `npm test` running Vitest in jsdom; `@/` resolving to repository root.

- [ ] **Step 1: Add a smoke test for the test environment**

Create `tests/setup.test.ts`:

```ts
import { describe, expect, it } from 'vitest';

describe('test environment', () => {
  it('provides a DOM', () => {
    expect(document.createElement('div')).toBeInstanceOf(HTMLElement);
  });
});
```

- [ ] **Step 2: Run the test and verify the missing runner failure**

Run: `npm test`

Expected: FAIL because the `test` script or Vitest is not configured.

- [ ] **Step 3: Configure the harness and remove the duplicate tree**

Add scripts `"test": "vitest run"` and `"test:watch": "vitest"`; add `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, and `@testing-library/user-event` as dev dependencies. Configure `vitest.config.ts` with jsdom, `tests/setup.ts`, and the `@` alias. Import `@testing-library/jest-dom/vitest` in setup. Delete only the duplicate `src/` tree after confirming canonical counterparts exist.

- [ ] **Step 4: Verify the harness**

Run: `npm test`

Expected: one passing smoke test.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json tsconfig.json vitest.config.ts tests src
git commit -m "chore: establish canonical app and test harness"
```

### Task 2: Typed brand, product, and retailer data

**Files:**
- Modify: `lib/site.ts`
- Replace: `lib/products.ts`
- Create: `lib/stores.ts`
- Create: `tests/data.test.ts`
- Move: existing categorized artwork within `public/products/` only where needed

**Interfaces:**
- Produces: `NavItem`, `site`, and `navigation` from `lib/site.ts`.
- Produces: `ProductCollectionId`, `Product`, `ProductCollection`, `products`, `collections`, and `getProductsByCollection(id)` from `lib/products.ts`.
- Produces: `Retailer`, `retailers`, and `storeCities` from `lib/stores.ts`.

- [ ] **Step 1: Write failing data-contract tests**

Test that navigation contains `/`, `/concentrates`, `/vape`, `/live-resin`, `/disposables`, and `/stores`; every product has a unique id, leading-slash image path, and nonempty alt text; every collection id is valid; every retailer exposes `status: 'demo' | 'verified'`; and `storeCities` is unique and alphabetized.

- [ ] **Step 2: Run the data test**

Run: `npm test -- tests/data.test.ts`

Expected: FAIL because the new contracts and retailer module do not exist.

- [ ] **Step 3: Implement exact data contracts**

Use these signatures:

```ts
export type ProductCollectionId =
  | 'classic'
  | 'inspired'
  | 'live-resin'
  | 'disposables'
  | 'concentrates';

export type Product = {
  id: string;
  name: string;
  collection: ProductCollectionId;
  image: string;
  alt: string;
  description?: string;
};

export type Retailer = {
  id: string;
  name: string;
  address: string;
  city: string;
  region: 'Washington';
  status: 'demo' | 'verified';
};
```

Register existing Inspired and Disposables images under their current file paths. Start collections without supplied art as empty arrays. Add clearly named sample retailer records with `status: 'demo'` and ensure the UI can label them as directory examples rather than confirmed stockists.

- [ ] **Step 4: Verify data contracts**

Run: `npm test -- tests/data.test.ts`

Expected: all data-contract tests pass.

- [ ] **Step 5: Commit**

```bash
git add lib public/products tests/data.test.ts
git commit -m "feat: define Regulator product and retailer data"
```

### Task 3: Global shell, age gate, header, and footer

**Files:**
- Modify: `app/layout.tsx`
- Replace: `components/AgeGate.tsx`
- Replace: `components/Header.tsx`
- Replace: `components/Footer.tsx`
- Modify: `components/SiteLogo.tsx`
- Create: `tests/age-gate.test.tsx`
- Create: `tests/footer.test.tsx`

**Interfaces:**
- `AgeGate(): JSX.Element` persists the key `regulator-age-confirmed` with value `yes`.
- `Header(): JSX.Element` consumes `navigation`.
- `Footer(): JSX.Element` consumes `navigation` and renders the complete disclaimer.

- [ ] **Step 1: Write failing age-gate and footer tests**

Cover: initial question, Yes persistence and dismissal, No access-denied state, accessible dialog labeling, complete disclaimer phrase “Cannabis has intoxicating effects”, all sitemap links, and `WAC 314-55-155(5)`.

- [ ] **Step 2: Run focused tests**

Run: `npm test -- tests/age-gate.test.tsx tests/footer.test.tsx`

Expected: FAIL against the incomplete shell.

- [ ] **Step 3: Implement the global shell**

Build the age gate as a client dialog that reads local storage after mount, locks body scroll while unresolved, focuses the heading, closes on Yes, and displays a stable denied view on No. Build a responsive header with menu button semantics and active-route presentation. Build the footer with human-readable sitemap, Discord callout, Washington statement, exact disclaimer, and WAC citation. Update root metadata and viewport color.

- [ ] **Step 4: Verify shell behavior**

Run: `npm test -- tests/age-gate.test.tsx tests/footer.test.tsx`

Expected: all shell tests pass.

- [ ] **Step 5: Commit**

```bash
git add app/layout.tsx components tests/age-gate.test.tsx tests/footer.test.tsx
git commit -m "feat: add age-gated Regulator site shell"
```

### Task 4: Editorial design system and reusable campaign components

**Files:**
- Replace: `app/globals.css`
- Replace: `components/Hero.tsx`
- Replace: `components/PageHero.tsx`
- Replace: `components/ProductGrid.tsx`
- Replace: `components/ProductSection.tsx`
- Replace: `components/ValueCards.tsx`
- Replace: `components/Reviews.tsx`
- Create: `components/Marquee.tsx`
- Create: `components/ProductCard.tsx`
- Create: `tests/product-grid.test.tsx`

**Interfaces:**
- `PageHero({ eyebrow, title, body, accent })` renders campaign introductions.
- `ProductGrid({ products, emptyTitle, emptyBody })` renders product cards or a useful empty state.
- `ProductSection({ id, eyebrow, title, body, products })` composes a collection section.
- `ProductCard({ product })` swaps failed artwork for a branded fallback.
- `Marquee({ items })` renders duplicated, aria-hidden motion content plus one accessible label.

- [ ] **Step 1: Write failing grid tests**

Test product names and alt text, empty-state copy, image error fallback, and collection section ids.

- [ ] **Step 2: Verify the tests fail**

Run: `npm test -- tests/product-grid.test.tsx`

Expected: FAIL because the new contracts and fallback do not exist.

- [ ] **Step 3: Implement components and tokens**

Define CSS custom properties for ink, paper, orange, acid, muted text, borders, spacing, and motion. Use local/system font stacks that require no runtime request. Add responsive grid layouts, hard borders, halftone background utilities, sticker labels, hover transforms, focus-visible rings, image fallback state, and `prefers-reduced-motion` overrides that disable marquee and transforms.

- [ ] **Step 4: Verify reusable UI**

Run: `npm test -- tests/product-grid.test.tsx`

Expected: all grid tests pass.

- [ ] **Step 5: Commit**

```bash
git add app/globals.css components tests/product-grid.test.tsx
git commit -m "feat: create editorial streetwear design system"
```

### Task 5: Homepage and product-family routes

**Files:**
- Replace: `app/page.tsx`
- Replace: `app/concentrates/page.tsx`
- Replace: `app/vape/page.tsx`
- Replace: `app/live-resin/page.tsx`
- Replace: `app/disposables/page.tsx`
- Modify: `app/not-found.tsx`
- Create: `tests/routes.test.tsx`

**Interfaces:**
- Consumes: `collections`, `getProductsByCollection`, `PageHero`, `ProductSection`, `ValueCards`, and `Reviews`.
- Produces: static route metadata and server-renderable route components.

- [ ] **Step 1: Write failing route-content tests**

Assert that Home contains the Regulator purpose statement, four value claims, three supplied review excerpts, and links to each product family; Vape contains `classic` and `inspired` section ids; each family route renders its correct collection heading; and not-found links home.

- [ ] **Step 2: Run the route tests**

Run: `npm test -- tests/routes.test.tsx`

Expected: FAIL because the route hierarchy and content are incomplete.

- [ ] **Step 3: Compose all routes**

Build the homepage from campaign hero, marquee, product-family links, value cards, supplied Discord reviews, community callout, and store teaser. Build each product page from page-specific metadata, `PageHero`, and the correct product collection. On Vape, render Classic first and Inspired second. Empty collections show visitor-friendly “artwork dropping soon” language while the README carries technical upload instructions.

- [ ] **Step 4: Verify routes**

Run: `npm test -- tests/routes.test.tsx`

Expected: all route-content tests pass.

- [ ] **Step 5: Commit**

```bash
git add app components tests/routes.test.tsx
git commit -m "feat: build Regulator campaign and collection pages"
```

### Task 6: Searchable Washington store directory

**Files:**
- Replace: `components/StoreFinder.tsx`
- Replace: `app/stores/page.tsx`
- Create: `tests/store-finder.test.tsx`

**Interfaces:**
- `StoreFinder({ retailers }: { retailers: Retailer[] }): JSX.Element` filters by normalized retailer name, address, and city and exposes an All city filter.

- [ ] **Step 1: Write failing interaction tests**

Test initial retailer rendering, case-insensitive text search, city-chip filtering, combined search plus city behavior, the All reset, the no-results reset action, and the visible “directory example” label for demo records.

- [ ] **Step 2: Run the finder tests**

Run: `npm test -- tests/store-finder.test.tsx`

Expected: FAIL because the complete filter interactions do not exist.

- [ ] **Step 3: Implement the store finder**

Use controlled `query` and `city` state. Normalize with `trim().toLocaleLowerCase()`. Filter records where the combined name/address/city text includes the query and the selected city is All or matches exactly. Render result count, search label, city buttons with `aria-pressed`, demo status text, and an empty-state button that clears both filters.

- [ ] **Step 4: Verify interactions**

Run: `npm test -- tests/store-finder.test.tsx`

Expected: all store-finder tests pass.

- [ ] **Step 5: Commit**

```bash
git add app/stores/page.tsx components/StoreFinder.tsx tests/store-finder.test.tsx
git commit -m "feat: add searchable Washington store directory"
```

### Task 7: SEO, content workflow documentation, and production verification

**Files:**
- Modify: `app/sitemap.ts`
- Modify: `app/robots.ts`
- Replace: `README.md`
- Modify: `.gitignore`
- Verify: `next.config.mjs`

**Interfaces:**
- `sitemap(): MetadataRoute.Sitemap` returns all six public page URLs.
- `robots(): MetadataRoute.Robots` points to the canonical sitemap.

- [ ] **Step 1: Write failing SEO contract tests**

Add `tests/seo.test.ts` asserting that sitemap URLs include all visitor routes exactly once and robots contains the canonical `/sitemap.xml` URL.

- [ ] **Step 2: Run SEO tests**

Run: `npm test -- tests/seo.test.ts`

Expected: FAIL if route coverage or canonical URLs are incomplete.

- [ ] **Step 3: Complete SEO and README**

Document prerequisites, `npm install`, `npm run dev`, `npm test`, and `npm run build`; the five exact public product folder conventions; the upload-plus-manifest workflow; square-image guidance; retailer editing and demo-status semantics; GitHub push instructions; and Vercel import/deploy steps. Ensure `.next`, coverage, local environment files, and test artifacts are ignored without ignoring public artwork.

- [ ] **Step 4: Run full verification**

Run: `npm test`

Expected: all tests pass.

Run: `npm run build`

Expected: Next.js production build succeeds and reports `/`, `/concentrates`, `/vape`, `/live-resin`, `/disposables`, `/stores`, `/robots.txt`, and `/sitemap.xml`.

Run: `git diff --check`

Expected: no whitespace errors.

- [ ] **Step 5: Commit final documentation and SEO**

```bash
git add app/sitemap.ts app/robots.ts README.md .gitignore tests/seo.test.ts next.config.mjs
git commit -m "docs: finish deployment and artwork workflow"
```

