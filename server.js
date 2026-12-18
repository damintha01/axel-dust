// Local / VPS entry point:  npm start  (or  npm run dev  for template hot-reload)
const app = require('./app');
const { connectDB } = require('./lib/db');
const cache = require('./lib/cache');

const PORT = process.env.PORT || 3000;
const isDev = process.argv.includes('--dev');

// Connect and warm the cache before accepting traffic, so the first visitor isn't slowed down
connectDB()
  .then(() => cache.refresh())
  .then(() => app.listen(PORT, () => console.log(`AXEL site running on http://localhost:${PORT}${isDev ? ' (dev)' : ''}`)))
  .catch((e) => {
    console.error('Startup failed:', e.message);
    process.exit(1);
  });
