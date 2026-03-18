const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getProjects, getProject, createProject, updateProject,
  deleteProject, getAdminProjects, getAdjacentProjects
} = require('../controllers/projectController');

router.get('/', getProjects);
router.get('/admin/all', protect, getAdminProjects);
router.get('/:slug', getProject);
router.get('/:slug/adjacent', getAdjacentProjects);
router.post('/', protect, createProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;
