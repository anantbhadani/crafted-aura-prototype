# Crafted Aura — Handmade Indian Art & Home Decor

A responsive e-commerce storefront prototype for **Crafted Aura**, a brand concept celebrating handmade Indian art, cultural devotion, nature-inspired creations and contemporary home decor.

The design direction combines the uploaded premium editorial storefront reference with the existing prototype's lightweight, responsive implementation. The goal is a warm, premium shopping experience that feels rooted in Indian craftsmanship while remaining approachable to modern shoppers.

## Live prototype

- **Website:** https://anantbhadani.github.io/crafted-aura-prototype/
- **GitHub repository:** https://github.com/anantbhadani/crafted-aura-prototype

The website is published with GitHub Pages through the GitHub Actions workflow in `.github/workflows/pages.yml`. The live URL is available when the Pages deployment workflow completes successfully and GitHub Pages is enabled with **GitHub Actions** as its build source.

## Design direction

The visual system uses a warm ivory and paper palette, deep wine accents, muted gold details, editorial serif headlines and clean sans-serif supporting text. The experience is intended to balance:

- **Divine Traditions:** devotional and heritage-inspired artwork, including Jagannath-inspired pieces.
- **Nature & Life:** expressive nature motifs and Tree of Life artwork.
- **Artistic Expressions:** contemporary handmade wall art and decorative pieces.
- **Thoughtful Gifting:** meaningful gifts for housewarmings, celebrations and special occasions.

The intended experience is premium and story-led rather than a generic catalogue. Product photography, craftsmanship details and clear calls to action should lead the shopping journey.

## Prototype features

- Responsive desktop and mobile storefront layout.
- Brand logo in the website header and browser tab.
- Hero section, collection discovery, featured product catalogue and brand-story content.
- Product search, category filters and price sorting.
- Add-to-bag interaction, cart drawer and subtotal calculation.
- Wishlist interaction.
- Newsletter demo interaction.
- Demo checkout confirmation; no payment is collected.
- Accessible newsletter email field with a programmatic label and email autocomplete.
- GitHub Actions workflow for automated GitHub Pages publishing.

## Responsive design principles

The desktop experience uses spacious editorial sections and multi-column product layouts. On smaller screens, the layout adapts to:

- A compact header and simplified navigation.
- A vertically stacked hero and story section.
- Two-column product cards on typical mobile widths, with smaller spacing on narrow screens.
- Stacked newsletter form controls and footer columns.
- Flexible grid sizing, contained text and images, and no intentional horizontal overflow.

The uploaded reference is a desktop-oriented design sample. Its structure is used as visual guidance, not copied unchanged; responsive behaviour should be preserved and tested at mobile widths.

## Demo content notice

This repository is a prototype. Product names, descriptions, prices, imagery, testimonials, customer/account details, order references and contact information may be illustrative. Replace them with verified business content before accepting customers or publishing the site as a live store. Use properly licensed product photography and obtain permission for customer testimonials.

## Backend and deployment scope

The repository includes an Express starter API at `backend/server.js`. **GitHub Pages only hosts static frontend files; it does not run the Express server.**

To connect a live backend:

1. Deploy the Express API to a Node.js hosting provider.
2. Configure the frontend API base URL to the deployed HTTPS endpoint (the current frontend can run as a demo without a live API).
3. Configure production data storage, validation, error handling, security controls and monitoring.
4. Integrate a payment provider only when the store is ready for real transactions.

The current demo checkout is not a payment gateway and must not be used to represent a completed real-world purchase. The API starter should also be treated as demonstration code until it has persistent storage, authentication/authorization where needed, input validation and production safeguards.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm start
```

The API starter runs on port `4174` (unless configured otherwise). To preview the static frontend, serve the repository root with a local static file server and open its local URL in a browser.

## GitHub Pages workflow

The workflow file `.github/workflows/pages.yml` publishes the repository's static site when changes are pushed to `main`, and can also be started manually from the Actions tab.

In the repository settings, configure **Settings → Pages → Build and deployment → Source: GitHub Actions**. Check the **Actions** tab for the latest workflow result.

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── pages.yml
├── assets/
│   └── crafted-aura-logo.svg
├── backend/
│   └── server.js
├── index.html
├── package.json
└── README.md
```

## Next improvements

- Apply the full editorial reference direction across the storefront while retaining mobile-first layout safeguards.
- Add dedicated product detail views with dimensions, materials, care and shipping information.
- Replace illustrative content with verified catalogue data and original product photography.
- Add persistent backend storage, customer accounts and secure order management.
- Integrate a production payment provider and transactional notifications.
- Test accessibility, performance and layouts across common desktop and mobile screen sizes.

---

**Crafted Aura — Handmade. Vibrant. Timeless. Crafted with Soul.**
