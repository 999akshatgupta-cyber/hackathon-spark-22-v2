const mongoose = require('mongoose');

// In-memory storage for fallback mode
let fallbackTeams = [];

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  domain: {
    type: String,
    enum: ["Web", "ML", "Design"],
    required: true
  },
  score: {
    type: Number,
    default: 0,
    min: 0
  },
  members: {
    type: [String], // Array of member names or emails
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Team = mongoose.model('Team', teamSchema);

// Fallback methods for in-memory storage
const fallbackMethods = {
  find: async (filter = {}) => {
    let results = fallbackTeams;
    if (filter.domain) {
      results = results.filter(team => team.domain === filter.domain);
    }
    return results.sort((a, b) => b.score - a.score); // Sort by score descending
  },
  findById: async (id) => fallbackTeams.find(team => team._id === id),
  findByIdAndUpdate: async (id, update, options = {}) => {
    const index = fallbackTeams.findIndex(team => team._id === id);
    if (index === -1) return null;

    fallbackTeams[index] = { ...fallbackTeams[index], ...update };
    return fallbackTeams[index];
  },
  create: async (data) => {
    const newTeam = {
      _id: Date.now().toString(),
      ...data,
      score: data.score || 0,
      members: data.members || [],
      createdAt: new Date()
    };
    fallbackTeams.push(newTeam);
    return newTeam;
  },
  insertMany: async (teams) => {
    teams.forEach(team => {
      fallbackTeams.push({
        _id: Date.now().toString() + Math.random(),
        ...team,
        score: team.score || 0,
        members: team.members || [],
        createdAt: new Date()
      });
    });
  },
  deleteMany: async () => {
    fallbackTeams = [];
  }
};

// Export a function that returns the appropriate methods
module.exports = () => {
  if (process.env.USE_FALLBACK === 'true') {
    return fallbackMethods;
  } else {
    return Team;
  }
};
