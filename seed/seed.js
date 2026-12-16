require('dotenv').config();
const mongoose = require('mongoose');
const { Product, Post } = require('../models');
const { products, posts } = require('./data');

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
  // Upsert by slug so re-running never duplicates and never touches inquiries
  for (const p of products) await Product.updateOne({ slug: p.slug }, { $set: p }, { upsert: true });
  for (const p of posts) await Post.updateOne({ slug: p.slug }, { $set: p }, { upsert: true });
  console.log(`Seeded ${products.length} products and ${posts.length} posts`);
  await mongoose.disconnect();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
