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

Images are in `public/images/`. To add a new image:

1. Put the JPG or PNG file in that folder.
2. Run `npm run images`. This creates a smaller `.webp` copy of every image.
3. Use the WebP path in the admin product form, for example `/images/my-filter.webp`.

## Performance

- **Memory cache:** products and posts are kept in memory ([lib/cache.js](lib/cache.js)), so public pages never wait on MongoDB. The cache reloads when a product is saved or deleted in the admin, and every 10 minutes. If you edit the database directly, restart the server to see the change straight away.
- **Compression:** HTML and CSS are gzip-compressed.
- **Browser caching:** CSS and JS are cached for one year, which is safe because each file's URL carries `?v=N`. When you change a CSS or JS file, raise that number in `views/partials/head.ejs` and `views/partials/foot.ejs`. Images are cached for 30 days.
- **Instant navigation:** Chrome and Edge prerender a page when the visitor hovers over its link. Other browsers prefetch it instead.
- **Template cache:** `npm start` compiles each template once. `npm run dev` recompiles on every request, so template edits show up without a restart.
