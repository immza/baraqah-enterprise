# Baraqah Enterprise — Website

A multi-page React site for Baraqah Enterprise: a digital catalog with category
browsing and "Order via Messenger" buttons — no cart, no checkout, just a
beautiful storefront that sends people straight to your inbox.

## Running it locally

You'll need [Node.js](https://nodejs.org) installed (v18 or newer).

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually `http://localhost:5173`).

To build the production-ready static files:

```bash
npm run build
```

This creates a `dist/` folder — upload its contents to any static host
(Netlify, Vercel, your own server, etc).

## What to edit, and where

You will almost never need to touch component code. Three files cover
everything day-to-day:

### 1. `src/data/siteConfig.js`
Your email, WhatsApp number, Facebook Page/Messenger links, and flagship
address. **Important:** `facebookPage` and `facebookMessenger` are currently
placeholders — replace them with your real Facebook Page URL and Messenger
link before launch. Every "Order via Messenger" button on the site reads from
this one file.

### 2. `src/data/products.js`
Your six categories and the products inside each. To add a product, copy an
existing entry inside a category's `products` array and edit the name,
description, and image.

To add a real photo: drop the image file into `public/products/`, then set
that product's `image` field to `"/products/your-file-name.jpg"`. Leave it as
`null` to show the "Photo coming soon" placeholder.

The current product names (Oud Al Malaki, Madani Kufi, etc.) are
placeholders so the site has something to show — swap them for your real
catalog whenever you're ready.

### 3. `src/data/notes.js`
The short blog/notes section. Add a new object to the array to publish a new
note; `body` accepts plain paragraphs separated by a blank line.

## Outlets

Only your flagship address (Khaddar Bazar Shopping Complex) is listed in
detail on the Contact page, with a note that there are more outlets. Once
you're ready to list all 8 by name, give me the addresses and I'll add an
outlet directory page.

## Structure

```
src/
  assets/         logo
  data/           siteConfig.js, products.js, notes.js — your editable content
  components/     reusable UI pieces (cards, nav, footer, dome motif)
  pages/          Home, Products, About, Contact, Notes
```
