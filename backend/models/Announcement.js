const mongoose = require('mongoose');

// In-memory storage for fallback mode
let fallbackAnnouncements = [];

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  createdBy: {
    type: String,
    required: true,
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field on save
announcementSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Announcement = mongoose.model('Announcement', announcementSchema);

// Fallback methods for in-memory storage
const fallbackMethods = {
  find: async () => fallbackAnnouncements.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)), // Sort by timestamp descending
  create: async (data) => {
    const newAnnouncement = {
      _id: Date.now().toString(),
      ...data,
      timestamp: new Date(),
      updatedAt: new Date()
    };
    fallbackAnnouncements.push(newAnnouncement);
    return newAnnouncement;
  },
  deleteMany: async () => {
    fallbackAnnouncements = [];
  },
  save: async function() {
    // For instances
    this.updatedAt = new Date();
    return this;
  }
};

// Export a function that returns the appropriate methods
module.exports = () => {
  if (process.env.USE_FALLBACK === 'true') {
    return fallbackMethods;
  } else {
    return Announcement;
  }
};
