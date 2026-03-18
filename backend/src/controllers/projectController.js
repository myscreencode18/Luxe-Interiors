const Project = require('../models/Project');

// GET all projects
exports.getProjects = async (req, res) => {
  try {
    const { category, featured, limit = 20, page = 1 } = req.query;
    const query = { status: 'published' };
    if (category && category !== 'All') query.category = category;
    if (featured === 'true') query.featured = true;

    const skip = (page - 1) * limit;
    const projects = await Project.find(query)
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .limit(Number(limit))
      .skip(skip)
      .select('-images -beforeAfterImages -materialsUsed');

    const total = await Project.countDocuments(query);

    res.json({ success: true, count: projects.length, total, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET single project by slug
exports.getProject = async (req, res) => {
  try {
    const project = await Project.findOne({ slug: req.params.slug, status: 'published' });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET next/prev project
exports.getAdjacentProjects = async (req, res) => {
  try {
    const current = await Project.findOne({ slug: req.params.slug });
    if (!current) return res.status(404).json({ success: false, message: 'Not found' });

    const next = await Project.findOne({ status: 'published', _id: { $gt: current._id } })
      .sort({ _id: 1 }).select('title slug heroImage category');
    const prev = await Project.findOne({ status: 'published', _id: { $lt: current._id } })
      .sort({ _id: -1 }).select('title slug heroImage category');

    res.json({ success: true, data: { next, prev } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ADMIN: Create project
exports.createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ADMIN: Update project
exports.updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, data: project });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// ADMIN: Delete project
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ADMIN: Get all projects (including drafts)
exports.getAdminProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ success: true, count: projects.length, data: projects });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
