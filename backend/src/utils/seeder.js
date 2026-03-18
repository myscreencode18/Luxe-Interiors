const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Project = require('../models/Project');
const Service = require('../models/Service');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/luxe-interiors';
const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');
};

const projects = [
  {
    title: 'Bandra Penthouse',
    subtitle: 'A modern sanctuary above the city',
    category: 'Residential',
    location: 'Mumbai, Maharashtra',
    size: '3200 sq ft',
    year: 2023,
    status: 'published',
    featured: true,
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600',
    images: [
      { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200', roomCategory: 'Living Room' },
      { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200', roomCategory: 'Kitchen' },
      { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200', roomCategory: 'Bedroom' },
    ],
    designStory: 'Perched 28 floors above sea level, this Bandra penthouse required a design language that honored its extraordinary views while creating intimate, livable spaces. We stripped away the superfluous and let the city become the art.',
    philosophy: 'Where the city meets the sky — designing spaces that breathe with their surroundings.',
    materialsUsed: [
      { name: 'Calacatta Marble', description: 'Italian marble for kitchen countertops and flooring' },
      { name: 'Smoked Oak', description: 'Custom millwork throughout the living areas' },
      { name: 'Brushed Brass', description: 'Hardware and fixture accents' },
    ],
    tags: ['penthouse', 'modern', 'luxury', 'mumbai'],
    clientTestimonial: {
      text: 'Priya understood our vision from day one. The result is a home that feels like us — effortlessly beautiful and deeply personal.',
      clientName: 'Rohit & Meera Sharma',
      clientTitle: 'Business Family, Mumbai'
    },
    budget: '₹1.2 Cr',
    duration: '8 months',
    order: 1
  },
  {
    title: 'Delhi Farm Villa',
    subtitle: 'Old-world grandeur, contemporary comfort',
    category: 'Residential',
    location: 'Chattarpur, New Delhi',
    size: '8500 sq ft',
    year: 2023,
    status: 'published',
    featured: true,
    heroImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600',
    images: [
      { url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200', roomCategory: 'Living Room' },
      { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200', roomCategory: 'Dining' },
    ],
    designStory: 'This sprawling farm villa demanded a design vocabulary rooted in Indian craftsmanship while embracing contemporary living. We sourced antique jali screens from Rajasthan, paired them with bespoke Italian furniture, and created a home that tells a story.',
    philosophy: 'Heritage and modernity — not as opposites, but as conversation partners.',
    materialsUsed: [
      { name: 'Kota Stone', description: 'Flooring throughout ground floor' },
      { name: 'Teak Wood', description: 'Custom carved doors and furniture' },
      { name: 'Jaisalmer Stone', description: 'Exterior cladding and garden features' },
    ],
    tags: ['villa', 'traditional', 'luxury', 'delhi'],
    clientTestimonial: {
      text: 'Walking into this house feels like stepping into a story. Every corner has a detail to discover.',
      clientName: 'Vikram Malhotra',
      clientTitle: 'Industrialist, Delhi'
    },
    budget: '₹2.8 Cr',
    duration: '14 months',
    order: 2
  },
  {
    title: 'Jaipur Boutique Hotel',
    subtitle: 'A palace reimagined for the modern traveller',
    category: 'Hospitality',
    location: 'Old City, Jaipur, Rajasthan',
    size: '12000 sq ft',
    year: 2022,
    status: 'published',
    featured: true,
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600',
    images: [
      { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200', roomCategory: 'Other' },
    ],
    designStory: 'A forgotten haveli in the heart of Jaipur\'s old city, transformed into a 12-room boutique hotel. We preserved every original fresco, restored centuries-old jarokha windows, and wove in discreet modern luxury.',
    philosophy: 'Preservation as design — honoring what exists while imagining what could be.',
    materialsUsed: [
      { name: 'Makrana Marble', description: 'Lobby flooring and feature walls' },
      { name: 'Restored Frescoes', description: 'Original 18th century artwork preserved' },
      { name: 'Handwoven Fabrics', description: 'Block-print textiles from local artisans' },
    ],
    tags: ['hospitality', 'heritage', 'boutique', 'jaipur'],
    budget: '₹3.5 Cr',
    duration: '18 months',
    order: 3
  },
  {
    title: 'Bengaluru Tech Office',
    subtitle: 'Where innovation feels like home',
    category: 'Commercial',
    location: 'Koramangala, Bengaluru',
    size: '5200 sq ft',
    year: 2023,
    status: 'published',
    featured: false,
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600',
    images: [
      { url: 'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=1200', roomCategory: 'Other' },
    ],
    designStory: 'A forward-thinking tech company asked us to design a space that fosters collaboration without sacrificing deep work. The result: a campus-like environment with biophilic design, acoustic zoning, and spaces that shift personality from morning to evening.',
    philosophy: 'The best offices make you forget you\'re in an office.',
    tags: ['office', 'commercial', 'biophilic', 'bengaluru'],
    budget: '₹85 L',
    duration: '5 months',
    order: 4
  }
];

const services = [
  {
    title: 'Residential Interior Design',
    slug: 'residential-interior-design',
    shortDescription: 'Complete design solutions for homes that reflect who you are.',
    fullDescription: 'We believe your home should be the most honest expression of yourself. Our residential design process is deeply personal — we start with listening, end with spaces that feel effortlessly yours.',
    scope: ['Space planning & layout', 'Concept development', 'Material & furniture selection', 'Lighting design', 'Custom millwork', 'Art curation', 'Execution supervision'],
    process: [
      { step: 1, title: 'Discovery', description: 'Understanding your lifestyle, aesthetic, and aspirations' },
      { step: 2, title: 'Concept', description: 'Mood boards, space plans, and design direction' },
      { step: 3, title: 'Design Development', description: 'Detailed drawings, material samples, furniture selections' },
      { step: 4, title: 'Execution', description: 'Vendor coordination, site supervision, quality control' },
      { step: 5, title: 'Styling', description: 'Final art placement, accessories, and photography' },
    ],
    timeline: '4–12 months depending on scope',
    budgetRange: '₹15L – ₹2Cr+',
    deliverables: ['2D & 3D drawings', 'Material specifications', 'Vendor list', 'Execution timeline', 'As-built documentation'],
    featured: true,
    order: 1
  },
  {
    title: 'Commercial Interior Design',
    slug: 'commercial-interior-design',
    shortDescription: 'Brand-aligned environments that inspire performance.',
    fullDescription: 'Commercial spaces are brand ambassadors. We design offices, retail stores, and corporate headquarters that communicate your brand values while maximizing functionality and employee wellbeing.',
    scope: ['Brand analysis & spatial strategy', 'Space planning', 'Furniture & system specifications', 'Lighting design', 'Signage & wayfinding', 'AV & technology integration'],
    process: [
      { step: 1, title: 'Brand Brief', description: 'Understanding your brand culture and workspace needs' },
      { step: 2, title: 'Space Strategy', description: 'Programming, zoning, and flow optimization' },
      { step: 3, title: 'Design', description: 'Full design development with specifications' },
      { step: 4, title: 'Documentation', description: 'Construction drawings and tender documents' },
      { step: 5, title: 'Delivery', description: 'Site supervision through to handover' },
    ],
    timeline: '3–8 months',
    budgetRange: '₹30L – ₹5Cr+',
    deliverables: ['Space plan', 'Design drawings', 'FF&E schedule', 'Tender documents', 'As-built record'],
    featured: true,
    order: 2
  },
  {
    title: 'Turnkey Projects',
    slug: 'turnkey-projects',
    shortDescription: 'Design through delivery — completely hands-off for you.',
    fullDescription: 'For clients who want perfection without the process. We handle everything from the first design sketch to the final piece of art on the wall.',
    scope: ['Complete design', 'All vendor procurement', 'Project management', 'Quality control', 'Move-in ready handover'],
    timeline: '6–18 months',
    budgetRange: '₹50L – ₹5Cr+',
    deliverables: ['Complete design package', 'All procurement handled', 'Snag-free handover', 'Warranty documentation'],
    featured: true,
    order: 3
  },
  {
    title: 'Design Consultation',
    slug: 'design-consultation',
    shortDescription: 'Expert guidance for your self-managed projects.',
    fullDescription: 'Not every project needs full service. Our consultation packages give you access to our expertise for specific challenges — whether it\'s a room refresh, material selection, or a second opinion.',
    scope: ['Site visit & assessment', 'Concept direction', 'Material recommendations', 'Vendor referrals', 'Styling guidance'],
    timeline: '1–4 weeks',
    budgetRange: '₹25,000 – ₹2L',
    deliverables: ['Consultation report', 'Material specification list', 'Recommended vendor contacts'],
    featured: false,
    order: 4
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([User.deleteMany(), Project.deleteMany(), Service.deleteMany()]);
    console.log('Cleared existing data');

    // Create admin user
    await User.create({ name: 'Priya Mehta', email: 'admin@luxeinteriors.com', password: 'Admin@123', role: 'admin' });
    console.log('Admin user created: admin@luxeinteriors.com / Admin@123');

    // Seed projects
   // Seed projects
const projectsWithSlug = projects.map(project => ({
  ...project,
  slug: slugify(project.title)
}));

await Project.insertMany(projectsWithSlug);
console.log(`${projects.length} projects seeded`);

    // Seed services
    await Service.insertMany(services);
    console.log(`${services.length} services seeded`);

    console.log('✅ Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
