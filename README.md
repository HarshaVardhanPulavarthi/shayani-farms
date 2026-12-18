# Shayani Farms Website

Static, frontend-only website for **Shayani Farms** — built for zero-build hosting on **GitHub + Cloudflare Pages**.

## Navigation & Structure

- **Always-Visible Top Banner** with 5 tabs:
  1. **Our Story** (`#story`) — Farm story paragraph + chronological timeline (Bought Farm, Built House, Bought Cows, Trees & Crops, Mango Orchard)
  2. **Our Products** (`#products`) — Organic Mangos, Native Cows & Natural Inputs, plus Ragi, Traditional Rice, Pulses, Amla, and Tamarind
  3. **Gallery** (`#gallery`) — Fullscreen lightbox photo gallery
  4. **Location & Contact** (`#contact`) — Farm location, Google Maps, WhatsApp, email, and Instagram
  5. **Order Now** (`order.html`) — Separate tab with embedded interactive Google Form

## How to Customize

1. **Swap in your real photos** inside `assets/images/` (`hero-orchard.jpg`, `timeline-1.jpg`..`timeline-5.jpg`) or add new ones and list them in `timeline-data.js`.
2. **Edit `timeline-data.js`** to update `SITE_CONFIG` (Instagram link, WhatsApp number, email, location, Google Maps link, Google Form embed URL), `TIMELINE_EVENTS`, and `GALLERY_PHOTOS`.

## Hosting on Cloudflare Pages (via GitHub)

1. Push this folder to a GitHub repository.
2. In your Cloudflare dashboard, go to **Workers & Pages &rarr; Create &rarr; Pages &rarr; Connect to Git**.
3. Select your repository, leave **Build command** blank, set **Build output directory** to `/`, and deploy.
4. Connect your Cloudflare custom domain under **Custom domains**.
