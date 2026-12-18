// In-memory cache of catalogue content so public pages never wait on MongoDB.
// Products and posts change rarely (only via the admin), so they are loaded once and
// then refreshed in the background (stale-while-revalidate) when older than MAX_AGE.
// This works both on a long-running server and on serverless (Vercel), where each
// warm function instance keeps its own copy.
const { Product, Post } = require('../models');

const MAX_AGE = 2 * 60 * 1000; // 2 minutes
const state = { products: [], bySlug: new Map(), posts: [], menu: [], loadedAt: 0 };
let inflight = null;

function refresh() {
  if (inflight) return inflight;
  inflight = (async () => {
    const [products, posts] = await Promise.all([
      Product.find().sort('order').lean(),
      Post.find({ published: true }).sort('-createdAt').lean(),
    ]);
    state.products = products;
    state.bySlug = new Map(products.map((p) => [p.slug, p]));
    state.posts = posts;
    state.menu = products.map(({ name, slug, type, category }) => ({ name, slug, type, category }));
    state.loadedAt = Date.now();
  })().finally(() => { inflight = null; });
  return inflight;
}

// First call waits for data; later calls return immediately and refresh in the background if stale.
async function ensureFresh() {
  if (!state.loadedAt) return refresh();
  if (Date.now() - state.loadedAt > MAX_AGE) {
    refresh().catch((e) => console.error('Cache refresh failed:', e.message));
  }
}

module.exports = { state, refresh, ensureFresh };
