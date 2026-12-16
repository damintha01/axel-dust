# AXEL Industries – AirFilters website

Website for AXEL Industries (Pvt) Ltd: MAXXCLEAN dust collectors, wet scrubbers and industrial & commercial air filters. It uses Node.js with Express and EJS, and stores its data in MongoDB (Atlas) through Mongoose.

## Setup

```bash
npm install
cp .env.example .env     # then fill in MONGODB_URI and ADMIN_PASS
npm run seed             # loads all products + blog post into MongoDB (safe to re-run)
npm start                # http://localhost:4000
```

`npm run dev` starts the server and restarts it when files change.

## Pages

| URL | What |
|---|---|
| `/` | Home: hero, stats, fabrication, dust collectors, app, filters, why us, projects, quote form |
| `/products` | All dust collectors and filters, grouped by category |
| `/products/:slug` | Product detail with benefits, features, specs and a quote form |
| `/about` | Vision, mission, stats, standards |
| `/blog`, `/blog/:slug` | Articles |
| `/contact` | Contact details, map, inquiry form |
| `/admin` | Inquiries inbox (HTTP Basic auth, using `ADMIN_USER` / `ADMIN_PASS` from `.env`) |
| `/admin/products` | Add, edit and delete products |

## MongoDB collections

- `products`: dust collectors and filters. The menu, cards and detail pages are generated from this collection.
- `inquiries`: every contact, quote and product form submission, with a status of new, contacted or closed.
- `posts`: blog articles.

## Images

Images are in `public/images/`. To add a product image, put the file in that folder and enter `/images/<file>` in the admin product form.
