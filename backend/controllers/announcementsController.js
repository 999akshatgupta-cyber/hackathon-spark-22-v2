// Announcement model will be loaded dynamically
let Announcement;

// Initialize Announcement model
const initAnnouncement = () => {
  if (!Announcement) {
    Announcement = require('../models/Announcement')();
  }
  return Announcement;
};

// Get all announcements
const getAnnouncements = async (req, res) => {
  try {
    const AnnouncementModel = initAnnouncement();
    // Get announcements and sort by timestamp (newest first)
    const announcements = await AnnouncementModel.find();
    announcements.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json(announcements);
  } catch (error) {
    console.error('Get announcements error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Create announcement (Admin only)
const createAnnouncement = async (req, res) => {
  try {
    const AnnouncementModel = initAnnouncement();
    const { title, content } = req.body;
    const createdBy = req.user.email; // From auth middleware

    // Validation
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    if (title.trim().length === 0 || content.trim().length === 0) {
      return res.status(400).json({ error: 'Title and content cannot be empty' });
    }

    // Create announcement
    const announcement = await AnnouncementModel.create({
      title: title.trim(),
      content: content.trim(),
      createdBy
    });

    res.status(201).json({ success: true, announcement });
  } catch (error) {
    console.error('Create announcement error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAnnouncements,
  createAnnouncement
};
