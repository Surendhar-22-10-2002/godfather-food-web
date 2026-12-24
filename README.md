# The Godfather Food — Driffield

A premium, cinematic ordering website for **The Godfather Food**, 25 Mill St, Driffield, YO25 6TN.

Built with **React 19 + Vite 8**, **Tailwind CSS v4**, **Redux Toolkit**, **Zustand**, **React Router**, **React Hook Form + Zod**, **Framer Motion**, **Lucide React** and **Axios**.

---

## Quick start

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run lint      # ESLint
npm run build     # production build → dist/
npm run preview   # preview the production build
```

Node 22+ is recommended (the project was built on Node v22.17.0 / npm 10.9.2).

---

## What is included

| Area | Details |
| --- | --- |
| Home | Hero with live opening status, 6-card category showcase, house favourites, meal-deal preview, kitchen story, delivery charges, honest reviews placeholder, newsletter signup |
| Full menu | All **213 dishes** across **23 categories** (exact numbering 1–213), category sidebar/chips, debounced search by name/description/number, vegetarian filter, sorting, grouped category sections, item customisation modal |
| Meal deals | All **13 numbered offers** grouped into 3 sections, **Munch Box Deal** with 3 × £11.99 options, **Offer 14 Dum Biryani Feast** as a clearly labelled weekend-only special, step-by-step deal configurators |
| Complimentary vouchers | Free garlic bread over £20, free cheesy/tomato garlic bread over £25, free 10" pizza over £35, free 12" pizza over £40 — on request only, one per order, disabled when a meal deal is in the basket, re-validated when the basket changes |
| Basket | Slide-out drawer + full basket page, quantity controls, customisation lines, persistence to `localStorage`, goods subtotal / voucher discount / subtotal, delivery-minimum progress |
| Checkout | 5-step flow — order type, customer details, delivery/collection details, summary, payment — with RHF + Zod validation, delivery-area charges, £7 delivery minimum, honest failure states |
| Order confirmation | Only renders a confirmed order returned by the backend. Never fakes success. Clears the basket after real confirmation |
| About / Contact | Brand story, gallery, full contact details, opening hours, live open/closed status, delivery charge table, allergen guidance |
| 404 | On-brand not-found page |
| SEO | Per-route title/description/canonical/OG/Twitter tags, accurate Restaurant JSON-LD (no fabricated ratings), `robots.txt`, `sitemap.xml` |
| Accessibility | Semantic landmarks, skip link, keyboard-trapped modals/drawers with focus restore, labelled controls, focus-visible rings, `aria-live` status messages, reduced-motion support |
| Performance | Route-level `React.lazy` + `Suspense`, vendor chunk splitting, lazy images with shimmer placeholders and fallbacks, WebP assets, debounced search, memoised filtering, `content-visibility` for menu sections |

---

## Project structure

```
public/
  favicon.svg
  robots.txt
  sitemap.xml
  images/
    brand/        logo
    hero/         hero-feast, hero-pizza, hero-burger, hero-wrap
    categories/   23 category images
    menu/         22 dish images used by menu items and deals
    about/        feast, pizza, steak
src/
  app/store.js                 Redux store + cart persistence (localStorage)
  components/
    cart/                      CartDrawer, CartLineItem, FreebiesPanel
    home/                      Hero, CategoryShowcase, FeaturedDishes, OffersPreview,
                               StoryStrip, DeliveryStrip, ReviewsPlaceholder, NewsletterSignup
    layout/                    AnnouncementBar, Header, MobileNav, Footer, Layout
    menu/                      ItemCard, ItemCustomizeModal
    offers/                    OfferConfigModal
    ui/                        Modal, Drawer, SmartImage, QuantityStepper, SectionHeading,
                               ErrorBoundary, RouteFallback, ScrollToTop
  features/
    menu/data/                 categories, menuPart1–4 (213 items), menuData, offers,
                               delivery, site, customisations, helpers
    menu/menuSelectors.js      filtering/sorting/formatting
    cart/                      cartSlice (Redux), rewards.js
    checkout/checkoutSlice.js
    orders/orderSlice.js
    payment/paymentService.js
    newsletter/newsletterService.js
  hooks/                       useDebounce, useDialogBehaviour, usePageMeta
  pages/                       Home, Menu, Offers, Cart, Checkout, OrderConfirmation,
                               About, Contact, NotFound
  stores/uiStore.js            Zustand UI state (drawers, mobile nav, quick view)
  styles/                      index.css, theme.css (brand tokens), animations.css
```

---

## Menu data notes

- All names, descriptions, prices, variants and badges come from the final printed menu PDFs (`page-1.pdf`, `page-2.pdf`).
- **Item 20 Peshwari Pizza** and **item 183 Lamb of Legend** have no description printed on the menu. They are flagged `needsVerification: true` and the UI asks customers to confirm details when ordering. No copy was invented.
- **Offer 14 (Dum Biryani Feast, £12.99)** is not on the finished 13-offer sheet, so it is presented separately as a **weekend-only** special, as requested.
- **Munch Box Deal** is three separately configurable £11.99 boxes (`munch-1` burger, `munch-2` wrap, `munch-3` 10" pizza).
- Vegetarian flags follow the printed **V** marks only.
- Offer choices map to the final 213-item numbering (e.g. Offer 8 naan/rice, Offer 9 curries + rice/naan/cans/desserts, Offer 12/13 biryanis).

---

## Backend & credentials

The frontend contains **no payment provider secret keys** and never fabricates an order confirmation. Two environment variables configure the integrations (see `.env.example`):

| Variable | Purpose | When unset |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL of the restaurant ordering backend | Checkout shows "Online ordering is not connected yet"; placing an order shows an honest "not confirmed" error with the phone number. No fake success. |
| `VITE_NEWSLETTER_ENDPOINT` | Newsletter sign-up endpoint | Newsletter section explains sign-up is not live and stores no email. |

### Expected backend contract

`POST {VITE_API_BASE_URL}/orders` receives:

```json
{
  "orderType": "delivery | collection",
  "deliveryArea": { "id": "driffield", "name": "Driffield", "charge": 2 },
  "customer": {
    "fullName": "…",
    "phone": "…",
    "email": "… | null",
    "address": { "line1": "…", "line2": "… | null", "town": "…", "postcode": "…" },
    "notes": "… | null"
  },
  "paymentMethod": "card | cash",
  "lines": [
    {
      "type": "item | deal | reward",
      "itemId": 1,
      "dealId": null,
      "rewardId": null,
      "name": "Margherita",
      "variantLabel": "12\"",
      "quantity": 1,
      "unitPrice": 8.9,
      "regularPrice": null,
      "selections": [{ "key": "note", "label": "Kitchen note", "value": "…", "text": "…" }]
    }
  ],
  "pricing": {
    "goodsSubtotal": 31.8,
    "voucherDiscount": 4.9,
    "subtotal": 26.9,
    "deliveryCharge": 2,
    "total": 28.9
  },
  "voucher": { "rewardId": "…", "itemId": 45, "name": "…", "itemName": "…" },
  "placedAt": "ISO-8601 timestamp"
}
```

Expected responses:

- **Card:** `{ "orderId": "…", "checkoutUrl": "https://provider.example/checkout/…" }` — the browser redirects to `checkoutUrl`. The provider's hosted page must redirect back to `/order-confirmation` only after the backend has confirmed payment via webhook.
- **Cash:** `{ "orderId": "…", "status": "confirmed" }` (or `"accepted"`) — only then is the confirmation page shown.
- **Errors:** non-2xx with `{ "message": "…" }`; the message is shown and the order stays unconfirmed.

The backend must:

1. Hold all payment provider secret keys (e.g. secret API key, webhook signing secret) server-side — never in this Vite app.
2. Re-validate every price, variant, deal selection, voucher eligibility, delivery minimum and opening hours against the server's own menu copy.
3. Persist the order and send it to the kitchen, then trigger customer confirmation.
4. Handle payment webhooks to mark card orders paid/confirmed.

`POST {VITE_NEWSLETTER_ENDPOINT}` receives `{ "email": "…" }`.

---

## Notes for launch

- Replace the placeholder images in `public/images/` with final photography when available (keep the same paths, or update the data files).
- Reviews are intentionally not fabricated — connect a verified review provider before enabling that section.
- Update the domain in `index.html`, `usePageMeta.js`, `robots.txt` and `sitemap.xml` if the live domain differs from `https://www.thegodfatherdriffield.co.uk`.
- The site uses BrowserRouter; configure the host to rewrite unknown paths to `/index.html` (SPA fallback).
