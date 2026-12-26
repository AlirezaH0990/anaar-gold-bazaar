# Portable frontend boundary

This is an independent mock-only review prototype, not the owner's external Next.js monorepo. No commercial API endpoint is assumed operational. `CatalogAdapter` is a prototype view-model interface, not a finalized production DTO. Future REST adapters can map `/api/v1/products`, categories and search contracts to these models once approved, without changing presentational cards.

Mock prices are literal display samples; `formatToman` only formats integer Toman strings via BigInt. It never computes authoritative prices, discounts or totals. Null price is explicit. Favorite/comparison state is memory-only for the current session, with no persistence decision implied. Category taxonomy, product names, weights and images are fictional. The current store name and icon are provisional.

This first review intentionally covers the homepage, overlays, visual tokens and three card proposals only. Product preview is not a full product-detail workflow. Cart/account panels explicitly disclose the later milestone. Payment, checkout, reservations, authoritative roles and admin workflows are not implemented or simulated as real authority. No service worker or private/financial cache is registered; manifest-only home-screen metadata and offline presentation are included. Offline caching, update prompts and production installability must be reviewed in the PWA quality milestone.

Unknown production decisions (monetary JSON, purity, dynamic attributes, session policy, business taxonomy, wishlist sync, gold-rate freshness, payment contracts, delivery polygon, state transitions, and permission enforcement) must be supplied by the owner/backend contract. Do not extrapolate them from mock values.
