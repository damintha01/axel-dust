// Reuse one MongoDB connection per process. On Vercel a warm function instance keeps
// the connection between requests, so only cold starts pay the connect cost.
const mongoose = require('mongoose');

let promise = null;

function connectDB() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!promise) {
    if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
    promise = mongoose
      .connect(process.env.MONGODB_URI, { maxPoolSize: 5, serverSelectionTimeoutMS: 8000 })
      .catch((e) => { promise = null; throw e; });
  }
  return promise;
}

module.exports = { connectDB };
