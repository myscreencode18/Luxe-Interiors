const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { protect } = require('../middleware/auth');

const settingsSchema = new mongoose.Schema({
  key: { type: String, unique: true },
  value: mongoose.Schema.Types.Mixed
}, { timestamps: true });

const Settings = mongoose.models.Settings || mongoose.model('Settings', settingsSchema);

router.get('/site', async (req, res) => {
  try {
    const settings = await Settings.find({ key: { $in: ['siteInfo', 'designer', 'socialLinks'] } });
    const result = {};
    settings.forEach(s => result[s.key] = s.value);
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.put('/:key', protect, async (req, res) => {
  try {
    const setting = await Settings.findOneAndUpdate(
      { key: req.params.key },
      { value: req.body },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: setting });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

module.exports = router;
