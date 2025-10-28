const mongoose = require('mongoose');

// In-memory storage for fallback mode
let fallbackUsers = [];

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ["organizer", "participant"],
    default: "participant"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const User = mongoose.model('User', userSchema);

// Fallback methods for in-memory storage
const fallbackMethods = {
  findOne: async (query) => {
    if (query.email) {
      return fallbackUsers.find(user => user.email === query.email.toLowerCase());
    }
    return null;
  },
  find: async () => fallbackUsers,
  findById: async (id) => fallbackUsers.find(user => user._id === id),
  create: async (data) => {
    const newUser = {
      _id: Date.now().toString(),
      ...data,
      email: data.email.toLowerCase(),
      createdAt: new Date()
    };
    fallbackUsers.push(newUser);
    return newUser;
  },
  deleteMany: async () => {
    fallbackUsers = [];
  },
  insertMany: async (users) => {
    users.forEach(user => {
      fallbackUsers.push({
        _id: Date.now().toString() + Math.random(),
        ...user,
        email: user.email.toLowerCase(),
        createdAt: new Date()
      });
    });
  }
};

// Export a function that returns the appropriate methods
module.exports = () => {
  if (process.env.USE_FALLBACK === 'true') {
    return fallbackMethods;
  } else {
    return User;
  }
};
