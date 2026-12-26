
# Swift Shop

A polished React storefront built with Vite and Tailwind CSS.  
Features include product browsing, filtering, comparison, a cart, and a simple checkout flow.

## Tech Stack
- **React 18** + **React Router v6**
- **Vite** (dev server: `npm run dev` – runs with `--host`)
- **Tailwind CSS** for styling
- LocalStorage based cart & comparison logic

## Getting Started

```bash
npm install
npm run dev   # launches http://localhost:5173 (accessible on network)
```

## Project Structure

```
src/
 ├─ components/      # Navbar, Footer, ProductCard, Carousel, Layout
 ├─ hooks/           # useCart, useCompare (state management)
 ├─ pages/           # Home, Products, ProductDetail, Compare, Cart, Checkout, OrderConfirmation
 ├─ data/            # static products.json
 ├─ App.jsx          # router setup
 └─ main.jsx         # entry point
public/
 └─ logo.svg         # brand logo (referenced in Navbar)
```

## Branding

- Primary accent: **#e57155**
- Secondary accent: **#b88259**
- Logo displayed in the navigation bar (`/logo.svg`).

## Scripts

- `npm run dev` – Development server with host flag.
- `npm run build` – Production build.
- `npm run preview` – Preview the production build.

Enjoy browsing and purchasing with Swift Shop!  
