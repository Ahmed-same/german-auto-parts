# Bavaria Parts

A demo auto-parts store for German cars: 55 parts across 8 categories for
BMW, Mercedes-Benz, Audi, Volkswagen and Porsche.

Built with vanilla HTML, CSS and JavaScript — no frameworks, no build step.

## Features

- 55 products with part numbers and OEM references, 8 categories, 5 brands
- Live search across names, brands, part numbers and OEM references
- Brand filter pills, category sidebar with counts, 4 sort orders
- Stock badges (in stock / low / out of stock), stock-aware cart limits
- Cart drawer with quantities, localStorage persistence,
  free delivery over 2,000 EGP
- Demo checkout (name, phone, address, cash or card on delivery)
  with order confirmation and order number
- Animated gradient background, fully responsive

## Tech

- `index.html` — layout, cart drawer, checkout modal
- `style.css` — design system, layout, animations, responsive rules
- `data.js` — brands, categories, 55 products (sample data)
- `app.js` — filtering, sorting, cart, checkout, UI logic

Open `index.html` in a browser, or serve the folder with any static server.

## Notes

- Bavaria Parts is a fictional store. All products, prices and OEM
  references are demo data.
- Icons are Twemoji (CC-BY 4.0), loaded from the jsDelivr CDN.
- The checkout is a front-end demo: no payment, no real orders.
