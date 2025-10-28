const express = require('express');
const router = express.Router();
const { getTeams, updateScore } = require('../controllers/teamsController');
const { authenticateToken, requireOrganizer } = require('../middleware/auth');

// GET /teams - Public route
router.get('/', getTeams);

// POST /admin/update-score - Admin only
router.post('/admin/update-score', authenticateToken, requireOrganizer, updateScore);

module.exports = router;
