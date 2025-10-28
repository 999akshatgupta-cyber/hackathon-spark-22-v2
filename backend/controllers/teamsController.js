// Team model will be loaded dynamically
let Team;

// Initialize Team model
const initTeam = () => {
  if (!Team) {
    Team = require('../models/Team')();
  }
  return Team;
};

// Get all teams
const getTeams = async (req, res) => {
  try {
    const TeamModel = initTeam();
    const { domain } = req.query;
    let filter = {};

    // Filter by domain if provided
    if (domain) {
      if (!['Web', 'ML', 'Design'].includes(domain)) {
        return res.status(400).json({ error: 'Invalid domain. Must be Web, ML, or Design' });
      }
      filter.domain = domain;
    }

    // Get teams and sort by score (highest first)
    const teams = await TeamModel.find(filter);
    teams.sort((a, b) => b.score - a.score);

    res.json(teams);
  } catch (error) {
    console.error('Get teams error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update team score (Admin only)
const updateScore = async (req, res) => {
  try {
    const TeamModel = initTeam();
    const { teamId, score } = req.body;

    // Validation
    if (!teamId || score === undefined) {
      return res.status(400).json({ error: 'Team ID and score are required' });
    }

    if (typeof score !== 'number' || score < 0) {
      return res.status(400).json({ error: 'Score must be a non-negative number' });
    }

    // Find and update team
    const team = await TeamModel.findByIdAndUpdate(
      teamId,
      { score },
      { new: true, runValidators: true }
    );

    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }

    res.json({ success: true, team });
  } catch (error) {
    console.error('Update score error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid team ID' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getTeams,
  updateScore
};
