// The Express app. Exported for Vercel (api/index.js); run locally via server.js.
require('dotenv').config();
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const compression = require('compression');
const { Product, Inquiry } = require('./models');
const site = require('./config/site');
const cache = require('./lib/cache');
const { connectDB } = require('./lib/db');

const isDev = process.argv.includes('--dev');
const onVercel = !!process.env.VERCEL;
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('view cache', !isDev); // compile EJS templates once (dev mode recompiles on each request)
app.set('trust proxy', 1); // correct client IP behind Vercel's proxy (used by the rate limiter)
app.disable('x-powered-by');
if (!onVercel) app.use(compression()); // Vercel compresses responses at its edge

// Static files. On Vercel, public/ is served by the CDN (cache headers in vercel.json)
// and never reaches this function. CSS/JS URLs carry ?v=N, so they may be cached for a year.
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders(res, file) {
    if (/\.(css|js)$/.test(file)) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    else res.setHeader('Cache-Control', 'public, max-age=2592000');
  },
}));
app.use(express.urlencoded({ extended: false, limit: '50kb' }));
app.use(express.json({ limit: '50kb' }));

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Make sure the DB is connected and the catalogue cache is loaded (instant when warm)
app.use(wrap(async (req, res, next) => {
  await connectDB();
  await cache.ensureFresh();
  next();
}));

// Shared locals: site info + nav menu, served from the in-memory cache
app.use((req, res, next) => {
  res.locals.site = site;
  res.locals.path = req.path;
  res.locals.menu = cache.state.menu;
  next();
});

const groupBy = (items, key) =>
  items.reduce((acc, it) => ((acc[it[key]] = acc[it[key]] || []).push(it), acc), {});

// ---------- Public pages (no DB round-trips) ----------
app.get('/', (req, res) => {
  const { products, posts } = cache.state;
  res.render('index', {
    title: site.tagline,
    collectors: products.filter((p) => p.type === 'dust-collector'),
    filters: products.filter((p) => p.type === 'filter' && p.featured).slice(0, 8),
    posts: posts.slice(0, 3),
  });
});

app.get('/products', (req, res) => {
  const all = cache.state.products;
  const collectors = all.filter((p) => p.type === 'dust-collector');
  const filterGroups = groupBy(all.filter((p) => p.type === 'filter'), 'category');
  res.render('products', { title: 'Products – Dust Collectors & Air Filters', collectors, filterGroups });
});

app.get('/products/:slug', (req, res, next) => {
  const product = cache.state.bySlug.get(req.params.slug);
  if (!product) return next();
  const related = cache.state.products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);
  res.render('product', { title: product.name, product, related, sent: req.query.sent });
});

app.get('/about', (req, res) => res.render('about', { title: 'About Us' }));

app.get('/blog', (req, res) => res.render('blog', { title: 'Blog & Insights', posts: cache.state.posts }));

app.get('/blog/:slug', (req, res, next) => {
  const post = cache.state.posts.find((p) => p.slug === req.params.slug);
  if (!post) return next();
  res.render('post', { title: post.title, post });
});

app.get('/contact', (req, res) =>
  res.render('contact', { title: 'Contact Us', sent: req.query.sent, product: req.query.product || '' })
);

// ---------- Inquiry API (saved to MongoDB) ----------
const hits = new Map(); // simple per-IP rate limit: 5 per 10 minutes
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

app.post('/api/inquiry', wrap(async (req, res) => {
  const wantsJson = req.is('application/json') || req.get('accept')?.includes('application/json');
  const back = (req.get('referer') || '/contact').split('?')[0];
  const fail = (status, error) =>
    wantsJson ? res.status(status).json({ ok: false, error }) : res.redirect(`${back}?sent=error#inquiry`);

  const b = req.body || {};
  if (b.website) return wantsJson ? res.json({ ok: true }) : res.redirect(`${back}?sent=1#inquiry`); // honeypot
  if (rateLimited(req.ip)) return fail(429, 'Too many requests. Please call us instead.');
  const email = String(b.email || '').trim();
  if (!b.name || !b.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return fail(400, 'Please fill in your name, a valid email and a message.');

  await Inquiry.create({
    name: String(b.name), email, phone: String(b.phone || ''), company: String(b.company || ''),
    product: String(b.product || ''), message: String(b.message),
    source: ['contact', 'quote', 'product'].includes(b.source) ? b.source : 'contact',
  });
  wantsJson ? res.json({ ok: true }) : res.redirect(`${back}?sent=1#inquiry`);
}));

// ---------- Admin (HTTP Basic auth) ----------
function safeEqual(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function adminAuth(req, res, next) {
  const [scheme, encoded] = (req.headers.authorization || '').split(' ');
  if (scheme === 'Basic' && encoded && process.env.ADMIN_PASS) {
    const [user, ...rest] = Buffer.from(encoded, 'base64').toString().split(':');
    if (safeEqual(user, process.env.ADMIN_USER || 'admin') && safeEqual(rest.join(':'), process.env.ADMIN_PASS)) return next();
  }
  res.set('WWW-Authenticate', 'Basic realm="AXEL Admin"').status(401).send('Authentication required');
}
app.use('/admin', adminAuth);

app.get('/admin', wrap(async (req, res) => {
  const filter = req.query.status ? { status: req.query.status } : {};
  const [inquiries, counts, productCount] = await Promise.all([
    Inquiry.find(filter).sort('-createdAt').limit(500).lean(),
    Inquiry.aggregate([{ $group: { _id: '$status', n: { $sum: 1 } } }]),
    Product.countDocuments(),
  ]);
  const c = Object.fromEntries(counts.map((x) => [x._id, x.n]));
  res.render('admin/inquiries', { title: 'Admin – Inquiries', inquiries, c, productCount, status: req.query.status || '' });
}));

app.post('/admin/inquiries/:id/status', wrap(async (req, res) => {
  if (['new', 'contacted', 'closed'].includes(req.body.status))
    await Inquiry.updateOne({ _id: req.params.id }, { status: req.body.status });
  res.redirect('/admin');
}));
app.post('/admin/inquiries/:id/delete', wrap(async (req, res) => {
  await Inquiry.deleteOne({ _id: req.params.id });
  res.redirect('/admin');
}));

app.get('/admin/products', wrap(async (req, res) => {
  const products = await Product.find().sort('type order').lean();
  res.render('admin/products', { title: 'Admin – Products', products });
}));

const lines = (s) => String(s || '').split('\n').map((l) => l.trim()).filter(Boolean);
const pairs = (s, a, b) => lines(s).map((l) => {
  const [k, ...v] = l.split('|');
  return { [a]: k.trim(), [b]: v.join('|').trim() };
});
function productFromForm(b) {
  return {
    name: b.name, slug: b.slug, type: b.type, category: b.category, series: b.series, tagline: b.tagline,
    image: b.image, summary: b.summary, description: b.description, order: Number(b.order) || 100,
    featured: b.featured === 'on', applications: lines(b.applications),
    benefits: pairs(b.benefits, 'title', 'text'), features: pairs(b.features, 'title', 'text'),
    specs: pairs(b.specs, 'label', 'value'),
  };
}

app.get('/admin/products/new', (req, res) =>
  res.render('admin/product-form', { title: 'New product', p: { type: 'filter', order: 100 }, error: null })
);
app.get('/admin/products/:id', wrap(async (req, res, next) => {
  const p = await Product.findById(req.params.id).lean().catch(() => null);
  if (!p) return next();
  res.render('admin/product-form', { title: `Edit ${p.name}`, p, error: null });
}));
app.post('/admin/products', wrap(async (req, res) => {
  const data = productFromForm(req.body);
  try {
    if (req.body.id) await Product.updateOne({ _id: req.body.id }, data, { runValidators: true });
    else await Product.create(data);
    await cache.refresh(); // show the change on the public site immediately
    res.redirect('/admin/products');
  } catch (e) {
    res.status(400).render('admin/product-form', { title: 'Product', p: { ...data, _id: req.body.id }, error: e.message });
  }
}));
app.post('/admin/products/:id/delete', wrap(async (req, res) => {
  await Product.deleteOne({ _id: req.params.id });
  await cache.refresh();
  res.redirect('/admin/products');
}));

// ---------- Errors ----------
app.use((req, res) => res.status(404).render('404', { title: 'Page not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Something went wrong. Please try again later.');
});

module.exports = app;
