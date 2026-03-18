const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true },
  location: { type: String },
  propertyType: { type: String, enum: ['Apartment', 'Villa', 'Penthouse', 'Office', 'Retail', 'Hotel', 'Other'] },
  propertySize: { type: String },
  budgetRange: { type: String, enum: ['5L-15L', '15L-30L', '30L-60L', '60L-1Cr', '1Cr+'] },
  timeline: { type: String, enum: ['1-3 months', '3-6 months', '6-12 months', '12+ months'] },
  message: { type: String, maxlength: 1000 },
  status: { type: String, enum: ['new', 'contacted', 'qualified', 'closed'], default: 'new' },
  source: { type: String, default: 'website' },
  notes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
