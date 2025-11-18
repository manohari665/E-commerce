# Diligent Store – MERN E‑Commerce

A minimal MERN e‑commerce app with product listing, product details, cart, and a mock checkout.

## Tech Stack
- Frontend: React (Vite), React Router, Tailwind CSS, Redux Toolkit
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB Atlas

## Quick Start

### 1) Backend
```
# in server/
npm install
cp .env.example .env
# edit .env with your MongoDB Atlas URI
npm run seed
npm run dev
```
Server runs at http://localhost:5000

### 2) Frontend
```
# in client/
npm install
npm run dev
```
App runs at http://localhost:5173

## API
- GET /api/products
- GET /api/products/:id
- POST /api/cart  { productId, quantity? }
- DELETE /api/cart/:id

## Scripts
- server: `npm run dev` with nodemon
- seed: `npm run seed`

## Environment
- server/.env: `MONGO_URI`, `PORT`
