// Rule model will be loaded dynamically
let Rule;

// Initialize Rule model
const initRule = () => {
  if (!Rule) {
    Rule = require('../models/Rule')();
  }
  return Rule;
};

// Get all rules
const getRules = async (req, res) => {
  try {
    const RuleModel = initRule();
    const rules = await RuleModel.find();
    rules.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)); // Sort by creation order

    res.json(rules);
  } catch (error) {
    console.error('Get rules error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create rule (Admin only)
const createRule = async (req, res) => {
  try {
    const RuleModel = initRule();
    const { title, description } = req.body;

    // Validation
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    if (title.trim().length === 0 || description.trim().length === 0) {
      return res.status(400).json({ error: 'Title and description cannot be empty' });
    }

    // Create rule
    const rule = await RuleModel.create({
      title: title.trim(),
      description: description.trim()
    });

    res.status(201).json({ success: true, rule });
  } catch (error) {
    console.error('Create rule error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getRules,
  createRule
};
