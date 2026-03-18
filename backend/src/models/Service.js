const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  icon: { type: String },
  shortDescription: { type: String, maxlength: 200 },
  fullDescription: { type: String },
  scope: [String],
  process: [{ step: Number, title: String, description: String }],
  timeline: { type: String },
  budgetRange: { type: String },
  deliverables: [String],
  image: { type: String },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
