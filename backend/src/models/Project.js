const mongoose = require('mongoose');
const slugify = require('slugify');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Project title required'], trim: true, maxlength: 100 },
  slug: { type: String, unique: true },
  subtitle: { type: String, trim: true, maxlength: 150 },
  category: { type: String, required: true, enum: ['Residential', 'Commercial', 'Hospitality', 'Office'] },
  location: { type: String, required: true },
  size: { type: String },
  year: { type: Number },
  status: { type: String, enum: ['draft', 'published'], default: 'published' },
  featured: { type: Boolean, default: false },
  heroImage: { type: String, required: true },
  images: [{ url: String, caption: String, roomCategory: { type: String, enum: ['Living Room', 'Kitchen', 'Bedroom', 'Bathroom', 'Dining', 'Exterior', 'Other'] } }],
  beforeAfterImages: [{ before: String, after: String, label: String }],
  designStory: { type: String, maxlength: 2000 },
  philosophy: { type: String, maxlength: 500 },
  materialsUsed: [{ name: String, description: String }],
  tags: [String],
  clientTestimonial: { text: String, clientName: String, clientTitle: String },
  budget: { type: String },
  duration: { type: String },
  order: { type: Number, default: 0 },
}, { timestamps: true });

projectSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
