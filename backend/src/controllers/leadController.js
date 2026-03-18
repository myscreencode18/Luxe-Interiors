const Lead = require('../models/Lead');

exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ success: true, message: 'Inquiry submitted successfully', data: lead });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};
    const skip = (page - 1) * limit;
    const leads = await Lead.find(query).sort({ createdAt: -1 }).limit(Number(limit)).skip(skip);
    const total = await Lead.countDocuments(query);
    res.json({ success: true, count: leads.length, total, data: leads });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateLeadStatus = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, { status: req.body.status, notes: req.body.notes }, { new: true });
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' });
    res.json({ success: true, data: lead });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Lead deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const Project = require('../models/Project');
    const [totalLeads, newLeads, totalProjects, publishedProjects] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'new' }),
      Project.countDocuments(),
      Project.countDocuments({ status: 'published' }),
    ]);
    const recentLeads = await Lead.find().sort({ createdAt: -1 }).limit(5);
    res.json({ success: true, data: { totalLeads, newLeads, totalProjects, publishedProjects, recentLeads } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
