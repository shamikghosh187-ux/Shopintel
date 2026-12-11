# ShopIntel

ShopIntel is a shopping-discovery and decision-support experience. It is designed to help people search products, narrow options by budget and use case, save items and compare the details that matter.

## Current experience

- Responsive homepage and category-based product browsing.
- Catalogue-wide search with product-family synonyms.
- Category catalogue filters for budget, brand and price sorting.
- Smart Finder that ranks catalogue items against search terms, budget, intended use and priorities.
- Product detail panels with structured features, use cases and strengths.
- Compare up to three products by category, sample price, use case, features and selected colour.
- Saved products that persist in the current browser.
- Named Saved Collections for organising products into lists; add an item to multiple lists and reopen a list as its own catalogue view.
- Price Intelligence watchlist with per-product target prices and manually recorded retailer observations, including a lowest-entered-price comparison and dated observation history.
- Shopping Memory that learns from searches, product views, time spent, saves and comparisons.
- Personalised recommendations and a recently explored row based on local activity.
- Mobile navigation and responsive layouts.

## Data and privacy boundaries

The current catalogue contains illustrative demo listings, fictional brands and sample prices. Editorial category images are used as inspiration; they are not exact product photographs.

ShopIntel is **not yet connected** to live retailer feeds, verified prices, stock availability, checkout or affiliate tracking. Price-watch observations are manually entered by the user, stored locally, and are not independently verified; target status against catalogue prices uses fictional sample data. There are no automatic retailer checks, price-drop notifications or live price-history charts yet. Smart Finder is currently a local catalogue-ranking feature, not a connected AI model. Search history, Shopping Memory events, saved product IDs, named collections and price watches are stored in the browser's local storage on that device. They are not synced to an account or cloud database. Shopping Memory can be cleared from the discovery section.

Do not present demo prices, sample brands or availability as live retailer information.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

Import the repository into Vercel and use the default Next.js settings.

## Next integration milestones

1. Replace demo listings with approved retailer/product feeds and real product identifiers.
2. Add price and stock freshness timestamps, retailer source links and affiliate attribution after program approval.
3. Add account-based sync and cloud-backed saved collections only when the privacy and authentication design is ready.
4. Connect a real recommendation/assistant service only after its provider, cost limits and data handling are defined.
