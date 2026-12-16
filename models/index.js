const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    type: { type: String, enum: ['dust-collector', 'filter'], required: true },
    category: { type: String, required: true }, // e.g. "Pre-Filters", "MAXXCLEAN Systems"
    series: String, // e.g. "MAXXCLEAN ZM Series"
    tagline: String,
    image: String,
    summary: String,
    description: String,
    benefits: [{ title: String, text: String }],
    features: [{ title: String, text: String }],
    specs: [{ label: String, value: String }],
    applications: [String],
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 100 },
  },
  { timestamps: true }
);

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, trim: true, maxlength: 40 },
    company: { type: String, trim: true, maxlength: 160 },
    product: { type: String, trim: true, maxlength: 160 },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    source: { type: String, default: 'contact' }, // contact | quote | product
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: String,
    image: String,
    sections: [{ heading: String, body: String, list: [String] }],
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = {
  Product: mongoose.model('Product', productSchema),
  Inquiry: mongoose.model('Inquiry', inquirySchema),
  Post: mongoose.model('Post', postSchema),
};
