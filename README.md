# BrokeFinds

An ultra-minimal, editorial-grade product discovery and affiliate curation catalog built for Indian college students.

## Features

- **Instant Search & `#code` Lookup**: Search by product name, store, category, or product code (`04` or `#04`).
- **Shareable URL Sync**: Search queries, categories, budget tiers, collections, and sort order sync to URL query parameters (`/?q=04`, `/?cat=Hostel`, `/?budget=999`) for sharing in Instagram Reels and DMs.
- **Curated Collections & Filters**: Filter by collection (`Hostel Starter Kit`, `Desk Glow-Up`, `Fits Under ₹799`), category (`Hostel`, `Fashion`, `Tech & Study`, `Grooming`), and budget tier (`Under ₹499`, `Under ₹999`, `Under ₹1,999`).
- **Saved Finds Shortlist**: Bookmark products to a slide-over drawer persisted in `localStorage`.
- **Quick-View Modal / Bottom Sheet**: View full student verdicts, copy direct Reel links (`/?q=<code>`), and jump to the store link.
- **Keyboard Shortcuts**: Press `/` to focus search and `Escape` to close open modals or drawers.
- **Offline-Safe Images**: Graceful fallback cards render if an image URL fails to load.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4
- **Icons**: `lucide-react`
- **Typography**: `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono`

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Adding New Products

All catalog items live in [`src/data/products.json`](src/data/products.json) (typed in [`src/types/product.ts`](src/types/product.ts)). Add a new JSON object to the array without modifying any component code:

```json
{
  "id": "unique-product-slug",
  "code": "13",
  "title": "Product Title",
  "category": "Hostel",
  "store": "AMAZON",
  "budgetLabel": "Under ₹799",
  "budgetMax": 799,
  "verdict": "One-line honest student verdict.",
  "reviewNote": "Full review note shown in the Quick-View modal.",
  "image": "https://...",
  "affiliateUrl": "https://...",
  "collections": ["hostel-starter"],
  "featuredOrder": 13,
  "addedOrder": 13
}
```

- **Valid `category` values**: `"Hostel"`, `"Fashion"`, `"Tech & Study"`, `"Grooming"`
- **Valid `store` values**: `"AMAZON"`, `"MYNTRA"`, `"FLIPKART"`, `"AJIO"`
- **Valid `collections` values**: `"hostel-starter"`, `"desk-glow-up"`, `"fits-under-799"`

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── components/
    │   ├── CollectionsStrip.tsx
    │   ├── EditorialHeader.tsx
    │   ├── FilterBar.tsx
    │   ├── Footer.tsx
    │   ├── ProductCard.tsx
    │   ├── ProductImage.tsx
    │   ├── QuickViewModal.tsx
    │   ├── SavedDrawer.tsx
    │   └── TopBar.tsx
    ├── data/
    │   └── products.json
    └── types/
        └── product.ts
```
