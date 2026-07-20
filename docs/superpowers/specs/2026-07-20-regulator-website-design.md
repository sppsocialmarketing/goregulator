# Regulator Website Rebuild — Design Specification

## Purpose

Rebuild the existing repository as a bold streetwear-inspired lifestyle website for Regulator, a Washington State cannabis brand. The site will present the brand, product families, verified customer reviews, compliance commitments, and a searchable retailer directory while remaining straightforward to deploy through GitHub and Vercel.

## Creative Direction

The approved direction is editorial streetwear. The visual system will use oversized condensed display typography, a black and warm-cream foundation, safety-orange and acid-green accents, hard-edged borders, halftone or grain textures, sticker-like labels, and asymmetric editorial layouts. Motion will be purposeful: image zooms, label shifts, underline sweeps, and small card rotations on hover. Product artwork remains the focal point and all interactions retain readable contrast and keyboard focus states.

The voice is confident, direct, and community-oriented. Copy will avoid medical or therapeutic claims.

## Architecture

The implementation will use the repository's existing Next.js App Router, React, and TypeScript setup. It will retain a single canonical `app/`, `components/`, and `lib/` structure and remove the duplicate `src/` application tree to prevent routing ambiguity. Styling will use the global stylesheet and focused React components without introducing a UI framework or external runtime service.

The site will be compatible with static-friendly Vercel deployment. Product and retailer content will be stored as typed local data, so the build is deterministic and requires no database or API credentials.

## Routes

- `/` — homepage with brand campaign hero, product-family navigation, value statements, customer reviews, community callout, and store-finder teaser.
- `/concentrates` — concentrates campaign header and artwork grid.
- `/vape` — vape landing page containing distinct Classic Collection and Inspired Collection sections.
- `/live-resin` — live resin campaign header and artwork grid.
- `/disposables` — disposables campaign header and artwork grid.
- `/stores` — searchable Washington retailer directory with city filtering.
- `/sitemap.xml` — generated search-engine sitemap.
- Unknown routes — branded not-found page with a route back home.

The footer will include a human-readable sitemap linking to all visitor-facing routes.

## Global Experience

### Age Gate

On first visit, a full-viewport modal asks, “Are you 21 or older?” with Yes and No actions. Yes stores approval in `localStorage` and unlocks the site on future visits in that browser. No replaces the prompt with an access-denied state and does not expose entry navigation. The modal traps focus, supports keyboard interaction, prevents background scrolling, and includes concise Washington adult-use language.

The age gate is a visitor acknowledgment, not identity verification, and will not claim otherwise.

### Header and Navigation

The header uses a large Regulator wordmark, bold desktop navigation, and an accessible mobile menu. It becomes more compact after scrolling while preserving a strong brand presence. Active-route styling, visible focus treatment, and reduced-motion behavior will be included.

### Footer

The footer includes the brand mark, page sitemap, Washington availability statement, Discord community callout, and the complete user-provided cannabis disclaimer followed by `WAC 314-55-155(5)`.

## Product Artwork System

Artwork is organized into these public directories:

```text
public/products/classic/Classic-01.png
public/products/inspired/Inspired-01.png
public/products/live-resin/Live Resin-01.png
public/products/disposables/Disposables-01.png
public/products/concentrates/Concentrates-01.png
```

Images are expected to be square (1:1). A typed manifest in `lib/products.ts` maps each image path to a display name, category, optional description, and alt text. This explicit manifest is necessary because browser code deployed on Vercel cannot dynamically enumerate files added to `public/` at runtime. The README will document the two-step content workflow: upload a square file, then add one manifest entry. Missing or invalid images will preserve the card layout and show a branded fallback rather than breaking the page.

Existing user-provided product artwork will be preserved and normalized into the appropriate collection folders where its category is known.

## Page Components

Reusable units will include:

- `Header` and `Footer` for global navigation and compliance content.
- `AgeGate` for persisted age acknowledgment.
- `CampaignHero` for large editorial page introductions.
- `Marquee` for restrained motion-based brand statements.
- `ProductGrid` and `ProductCard` for square artwork and collection metadata.
- `ValueCards` for DOH Compliant, Pesticide Free, Great Value, and Community claims.
- `Reviews` for the three supplied verified-Discord testimonials.
- `StoreFinder` for search, city chips, empty states, and retailer cards.

Each component will have a single responsibility and accept typed content rather than embedding page-specific data where practical.

## Store Finder

The store finder will search retailer name, city, and address using client-side filtering. City chips will provide a second filter, with an “All” option. Retailer records will live in one typed data file and use clearly labeled demonstration entries unless verified retailer details already exist in the repository. The interface will never present invented stores as confirmed Regulator stockists. An empty state will suggest clearing filters or checking back for new locations.

No map API, geolocation permission, or external locator service is required.

## Content Requirements

The site will communicate:

- Regulator is a Washington State cannabis brand offering vapes and concentrates at accessible price points.
- All Regulator products adhere to Department of Health regulations.
- Products are pesticide free.
- The brand emphasizes the intersection of quality and price.
- The Discord community has more than 1,000 members and provides direct access for questions.
- Reviews are submitted by verified customers through the dedicated Discord server.

The three supplied reviews will be reproduced with light punctuation cleanup only when needed for presentation, without changing their meaning.

## Responsive and Accessible Behavior

Layouts will support mobile, tablet, and desktop widths. Product grids will progress from one or two columns on small screens to larger editorial grids on wide screens. Navigation, filters, modals, and calls to action will work by keyboard. Semantic headings, meaningful image alt text, visible focus states, adequate contrast, reduced-motion preferences, and scroll locking for open overlays are required.

## Error and Empty States

- Product images use a branded visual fallback if an asset cannot load.
- Empty product collections explain the upload-and-manifest workflow without exposing technical errors to visitors.
- Store search with no matches displays a helpful reset action.
- Declining the age gate displays a stable access-denied view.
- Invalid routes render the branded not-found page.

## SEO and Hosting

Each route will have descriptive metadata appropriate to its product family. `robots.ts` and `sitemap.ts` will use the canonical site configuration. The README will cover local development, adding product images, editing retailer data, GitHub usage, and Vercel deployment. The production build must not depend on secrets.

## Verification

Completion requires:

1. TypeScript and Next.js production build success.
2. All listed routes render without runtime errors.
3. Age-gate Yes, No, persistence, focus, and scroll-lock behaviors work.
4. Navigation and store filters work at mobile and desktop widths.
5. Product cards display square artwork with useful fallbacks.
6. Reduced-motion and keyboard-focus behavior are present.
7. The footer contains the complete required disclaimer and sitemap links.
8. No duplicate application tree or obsolete implementation remains.

## Out of Scope

E-commerce, online ordering, inventory synchronization, user accounts, analytics configuration, a CMS, a map API, and automatic filesystem discovery after deployment are outside this rebuild.
