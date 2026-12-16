// In-memory cache of catalogue content so public pages never wait on MongoDB.
// Products and posts change rarely (only via the admin), so we load them once and
// reload after every admin write. A periodic refresh picks up direct DB edits.
const { Product, Post } = require('../models');

const state = { products: [], bySlug: new Map(), posts: [], menu: [], loadedAt: 0 };

async function refresh() {
  const [products, posts] = await Promise.all([
    Product.find().sort('order').lean(),
    Post.find({ published: true }).sort('-createdAt').lean(),
  ]);
  state.products = products;
  state.bySlug = new Map(products.map((p) => [p.slug, p]));
  state.posts = posts;
  state.menu = products.map(({ name, slug, type, category }) => ({ name, slug, type, category }));
  state.loadedAt = Date.now();
}

function startAutoRefresh(ms = 10 * 60 * 1000) {
  setInterval(() => refresh().catch((e) => console.error('Cache refresh failed:', e.message)), ms).unref();
}

module.exports = { state, refresh, startAutoRefresh };
