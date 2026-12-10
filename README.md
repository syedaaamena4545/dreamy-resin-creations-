# Dreamy Resin Creations — Website starter

A mobile-first storefront/PWA starter based on the three design reference images supplied for Dreamy Resin Creations. Includes a responsive home page, product catalogue, search/category filters, demo shopping bag, country/currency selector, enquiry form, and a local-device preview of the 6-stamp Dreamy Rewards Club.

## Run locally

No build step is required. Open `index.html` in a browser, or serve this folder with any static web server. For PWA/service-worker testing, use localhost or HTTPS.

## Deploy to GitHub + Cloudflare Pages

1. Create a new **public or private** GitHub repository, for example `dreamy-resin-creations`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. In Cloudflare Pages, connect the repository.
4. Framework preset: **None**. Build command: leave empty. Build output directory: `/` (or `.` if the dashboard requires it).
5. Deploy. Add a custom domain when ready.

## Important: current demo boundaries

This is the first frontend foundation, not a live store yet:
- Product data is sample content in `app.js`; replace names, prices, categories and photos with the customer's approved catalogue.
- Currency conversion uses indicative hard-coded display rates. It is not a live FX feed and does not charge in the selected currency.
- Cart and stamp count are stored in the current browser only. They are not shared between devices or customer accounts.
- The checkout is a demonstration only. It does not create an order, collect payment, calculate tax/duties, or arrange shipping.
- Contact form is not connected to email/WhatsApp yet.
- The six-stamp reward is a suggested configurable scheme, not an approved legal offer. Define minimum spend, eligible products, reward value, expiry, refund handling and country rules before launch. Live stamps must be awarded only by the backend after verified paid/delivered orders.
- English is the complete interface. Hindi is shown as a future language option; additional translations need to be completed before enabling them.
- The PWA can be installed from a compatible browser. A signed Android APK/AAB and Play Store release are a separate packaging/release step.

## Next development phase

1. Confirm the real product catalogue, product photos, pricing and custom-order rules.
2. Build secure backend/API and database for customers, products, orders, shipping zones, coupons and loyalty ledger.
3. Connect a payment provider that supports the seller's country, settlement currency and target countries. Confirm international card acceptance, refunds and compliance with the provider.
4. Configure shipping carriers, delivery estimates, duties/taxes messaging and return policy by destination.
5. Add secure admin dashboard, email notifications, customer accounts and verified rewards.
6. Package the approved website as an Android app and test checkout end-to-end.

## Project structure

- `index.html` — storefront structure
- `styles.css` — responsive visual design
- `app.js` — demo catalogue, cart, currency display and rewards preview
- `manifest.webmanifest`, `sw.js`, `icons/` — installable PWA foundation
- `assets/` — customer-provided visual references (not final product photography)


## Full-width hero banner update
The homepage hero is a full-width slider with no mockup or framed card. Desktop and tablet show the banner at 2.4:1, phones use a 3:1 text-first crop. It uses `assets/hero-banner.jpg` and `assets/slider-banner-2.jpg`, with autoplay, arrows, dots, swipe and layout-stable sizing.
