const express = require('express');
const router = express.Router();
const { getRules, createRule } = require('../controllers/rulesController');
const { authenticateToken, requireOrganizer } = require('../middleware/auth');

// GET /rules - Public route
router.get('/', getRules);

// POST /admin/rule - Admin only
router.post('/admin/rule', authenticateToken, requireOrganizer, createRule);

module.exports = router;
