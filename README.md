# Slice House — Pizza Menu

A responsive pizza menu and ordering UI built with React and Vite.

## Features

- Responsive landing page and pizza menu
- Search pizzas by name or description
- Filter by category
- Pizza cards with descriptions, prices, ratings and tags
- Interactive shopping bag with quantity controls and subtotal
- Demo checkout flow (no real payment processing)
- Accessible button labels and mobile-friendly layout

## Tech stack

- React 18
- Vite 6
- JavaScript
- CSS
- Lucide React icons

## Getting started

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in the `dist` directory.

## Customization

- Edit pizza items and image URLs in `src/data/menu.js`.
- Update restaurant name, address, opening hours and contact details in `src/App.jsx`.
- Change theme colours, typography and responsive styles in `src/index.css`.

## Deployment

Deploy to Vercel or Netlify with build command `npm run build` and output directory `dist`.

## Important

Checkout is a front-end demonstration only. It does not create real orders, connect to a backend, or process payments. Add a secure backend and payment provider before accepting real customer orders.
