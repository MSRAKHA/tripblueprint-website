# TripBlueprint website

A responsive, static website ready for Netlify deployment.

## Preview locally
Open `index.html` in a browser, or run a local static server from this folder.

## Before publishing
1. Open `products.js`.
2. The featured Umrah guide is already connected to your Whop product: https://whop.com/tripblueprint-0020/trip-blueprint-umrah-travel-companion/
3. Update the displayed price if you want a price shown on the website.
4. Replace `assets/umrah-cover-placeholder.svg` with your final ebook cover, keeping the path or updating `cover` in `products.js`.
5. Update the contact details / social links when you have them. The current site does not invent contact information.

## Add another ebook
Add another object to `window.TRIPBLUEPRINT_PRODUCTS` in `products.js`:

```js
{
  id: "unique-product-id",
  title: "Your ebook title",
  subtitle: "A short subtitle",
  category: "CATEGORY",
  description: "What the reader will learn or receive.",
  format: "PDF EBOOK · XX PAGES",
  price: "₹XXX",
  cover: "assets/your-cover.jpg",
  featured: false,
  purchaseUrl: "https://whop.com/your-product-link/"
}
```

Upload the new cover image into the `assets` folder. The catalogue automatically creates a product card for each object.

## Deploy to Netlify
- Drag the entire `tripblueprint-site` folder into Netlify Drop, or
- Push the folder to a GitHub repository and import that repository in Netlify.
- Build command: leave blank.
- Publish directory: `.` (the project root).

This is a static site; no build step or server is required.
