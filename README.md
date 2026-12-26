# Crafted Aura — Prototype

Responsive storefront concept for handcrafted Indian art, devotional pieces and contemporary decor.

## Live demo
Published through GitHub Pages from the `main` branch using GitHub Actions.

## Features
- Responsive mobile and desktop layout
- Traditional/divine collection alongside aesthetic contemporary collections
- Product browsing, category filters, search, cart and wishlist
- Demo checkout only — no real payments or order processing

## Backend
`backend/server.js` is an Express demo API. GitHub Pages cannot host Node.js; deploy this API separately to a Node host and set `window.CRAFTED_AURA_API_BASE` in `index.html` to its HTTPS URL if you want live API integration.

## Local setup
Run `npm install`, then `npm start` to launch the API on port 4174. The static site can be served from the repository root with any static server.
