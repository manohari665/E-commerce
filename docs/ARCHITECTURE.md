# Diligent Store – Technical Architecture

## Overview
A MERN e‑commerce app with a lightweight Express API and a React frontend using Redux Toolkit for state. MongoDB Atlas stores products and cart items (mock checkout).

## Modules
- Server (Node + Express + Mongoose)
  - src/index.js – Express app and routes
  - src/config/db.js – Mongo connection
  - src/routes/products.js – Products REST endpoints
  - src/routes/cart.js – Cart REST endpoints
  - src/schemas/Product.js – Product schema
  - src/schemas/Cart.js – Cart item schema
  - scripts/seed.js – Seed sample products

- Client (React + Vite + React Router + Tailwind + Redux Toolkit)
  - src/main.tsx|jsx – App bootstrap
  - src/App.tsx|jsx – Router layout
  - src/pages/Home.tsx – Product grid
  - src/pages/ProductDetails.tsx – Product view + Add to cart
  - src/pages/Cart.tsx – Cart management + totals
  - src/pages/Checkout.tsx – Mock checkout
  - src/components/* – UI components
  - src/store/index.ts – Redux store
  - src/features/productsSlice.ts – Products async fetch
  - src/features/cartSlice.ts – Cart operations

## Data Flow
- Client fetches products from `GET /api/products` and details from `GET /api/products/:id`.
- Client dispatches cart actions that call `POST /api/cart` and `DELETE /api/cart/:id`.
- Redux slices manage local state for cart and products; UI subscribes via hooks.

## API Endpoints
- GET /api/health – health probe
- GET /api/products – list all products
- GET /api/products/:id – get a product
- GET /api/cart – get current cart items
- POST /api/cart – add/increase `{ productId, quantity? }`
- DELETE /api/cart/:id – remove cart line item by id

## Database
- Product
  - name: String
  - description: String
  - image: String (URL)
  - price: Number
  - category: String
- CartItem
  - productId: ObjectId -> Product
  - quantity: Number
  - totalPrice: Number

## Environment
- `server/.env`
  - `MONGO_URI` – MongoDB Atlas connection string
  - `PORT` – API port (default 5000)
- `client/.env`
  - `VITE_API_BASE` – e.g. http://localhost:5000

## Build/Run
- Server: `npm run dev` in `server/`
- Client: `npm run dev` in `client/`

## Notes
- CORS enabled for local dev.
- Server logs requests with morgan.
- Seed script resets and inserts sample products.
