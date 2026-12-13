# Binhi Farm Supply

A React + TypeScript e-commerce frontend built for Mini Project 2 (AIM-FSDAI).

## Product

An online farm supply store for small farmers. It sells seeds, fertilizer, farm tools and irrigation gear, and delivers cash on delivery. This is a different product category from my capstone.

## Tech Stack

- React + TypeScript (strict mode, no `any`)
- Zustand (cart state, saved in the browser so it stays after a refresh)
- shadcn/ui (Button, Card, Badge, Input, Label, Separator) with Tailwind CSS
- React Router for the pages
- TanStack Query for loading the products
- Zod to check the product data and the checkout form (with React Hook Form)
- Vite

## Pages

- Product Listing (`/`) - all products in a grid, with search, category filters, stock labels and an Add to cart button on each card
- Product Detail (`/products/:id`) - one product with its price, description, highlights and stock, plus a quantity picker and Add to cart
- Cart (`/cart`) - the items in the cart where you can change quantities or remove items, the order total with shipping, and a checkout form

## Setup

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+ (Vite 8 needs it). Check with `node -v`.

Run these two commands in your project root:

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Screenshots

**Product Listing**

![Product listing](screenshots/listing.png)

**Product Detail**

![Product detail](screenshots/detail.png)

**Cart**

![Cart](screenshots/cart.png)

**Product Listing on a phone**

![Product listing on a phone](screenshots/listing-mobile.png)

## Live Demo (stretch goal)

https://binhi-farm-supply.vercel.app/
