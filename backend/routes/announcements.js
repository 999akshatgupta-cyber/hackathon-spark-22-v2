const express = require('express');
const router = express.Router();
const { getAnnouncements, createAnnouncement } = require('../controllers/announcementsController');
const { authenticateToken, requireOrganizer } = require('../middleware/auth');

// GET /announcements - Public route
router.get('/', getAnnouncements);

// POST /admin/announcement - Admin only
router.post('/admin/announcement', authenticateToken, requireOrganizer, createAnnouncement);

module.exports = router;
