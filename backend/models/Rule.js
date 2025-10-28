const mongoose = require('mongoose');

// In-memory storage for fallback mode
let fallbackRules = [];

const ruleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Rule = mongoose.model('Rule', ruleSchema);

// Fallback methods for in-memory storage
const fallbackMethods = {
  find: async () => fallbackRules.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)), // Sort by creation order
  create: async (data) => {
    const newRule = {
      _id: Date.now().toString(),
      ...data,
      createdAt: new Date()
    };
    fallbackRules.push(newRule);
    return newRule;
  },
  deleteMany: async () => {
    fallbackRules = [];
  },
  save: async function() {
    // For instances
    return this;
  }
};

// Export a function that returns the appropriate methods
module.exports = () => {
  if (process.env.USE_FALLBACK === 'true') {
    return fallbackMethods;
  } else {
    return Rule;
  }
};
