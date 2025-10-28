require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes after connection
let authRoutes, teamRoutes, announcementRoutes, ruleRoutes;

const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = socketIo(server, {
  cors: {
    origin: [
      process.env.FRONTEND_URL || "http://localhost:5173",
      "http://localhost:8080",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Connect to MongoDB (or set fallback mode)
connectDB().then(async () => {
  // Now import routes and models (they will use appropriate storage based on USE_FALLBACK)
  authRoutes = require('./routes/auth');
  teamRoutes = require('./routes/teams');
  announcementRoutes = require('./routes/announcements');
  ruleRoutes = require('./routes/rules');

  // Import models
  const User = require('./models/User')();
  const Team = require('./models/Team')();
  const Announcement = require('./models/Announcement')();
  const Rule = require('./models/Rule')();

  // Seed data if using fallback mode
  if (process.env.USE_FALLBACK === 'true') {
    console.log('🌱 Seeding in-memory database...');

    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    const organizerPassword = await bcrypt.hash('organizer123', salt);
    const participantPassword = await bcrypt.hash('participant123', salt);

    // Create sample users
    await User.create({
      email: 'organizer@test.com',
      password: organizerPassword,
      role: 'organizer'
    });

    await User.create({
      email: 'participant@test.com',
      password: participantPassword,
      role: 'participant'
    });

    // Create sample teams
    const teamsData = [
      {
        name: 'Web Warriors',
        domain: 'Web',
        score: 100,
        members: ['Alice Johnson', 'Bob Smith']
      },
      {
        name: 'ML Minds',
        domain: 'ML',
        score: 85,
        members: ['Charlie Brown', 'Diana Prince']
      },
      {
        name: 'Design Dreamers',
        domain: 'Design',
        score: 92,
        members: ['Eve Wilson', 'Frank Miller']
      },
      {
        name: 'Code Craze',
        domain: 'Web',
        score: 88,
        members: ['Grace Lee', 'Henry Davis']
      },
      {
        name: 'AI Avengers',
        domain: 'ML',
        score: 95,
        members: ['Ivy Chen', 'Jack Wilson']
      }
    ];

    for (const teamData of teamsData) {
      await Team.create(teamData);
    }

    // Create sample rules
    const rulesData = [
      {
        title: 'No hardcoded solutions',
        description: 'All solutions must be dynamic and adaptable. Hardcoded values will result in disqualification.'
      },
      {
        title: 'Submissions must be original',
        description: 'All code and designs must be original work. Plagiarism will lead to immediate disqualification.'
      },
      {
        title: 'Respect the deadline',
        description: 'All submissions must be completed and submitted before the final deadline. Late submissions will not be accepted.'
      }
    ];

    for (const ruleData of rulesData) {
      await Rule.create(ruleData);
    }

    // Create sample announcement
    await Announcement.create({
      title: 'Welcome to Hackathon 2025!',
      content: 'We are excited to have you all here. The hackathon officially begins now. Good luck to all participants!',
      createdBy: 'organizer@test.com'
    });

    console.log('✅ In-memory database seeded');
  }

  // Middleware (must be after routes are imported)
  app.use(cors({
    origin: [
      process.env.FRONTEND_URL || "http://localhost:5173",
      "http://localhost:8080",
      "http://localhost:5173"
    ],
    credentials: true
  }));

  app.use(express.json({ limit: '10mb' })); // For large payloads if needed
  app.use(express.urlencoded({ extended: true }));

  // Routes
  app.use('/auth', authRoutes);
  app.use('/teams', teamRoutes);
  app.use('/announcements', announcementRoutes);
  app.use('/rules', ruleRoutes);

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({ 
      status: 'OK', 
      message: 'Hackathon Dashboard Backend is running',
      storage: process.env.USE_FALLBACK === 'true' ? 'in-memory' : 'mongodb'
    });
  });

  // Error handling middleware
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
  });

  // 404 handler
  app.use('*', (req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  // Start server after everything is set up
  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`🌐 Frontend URL: ${process.env.FRONTEND_URL || "http://localhost:8082"}`);
    if (process.env.USE_FALLBACK === 'true') {
      console.log('💾 Using in-memory storage (fallback mode)');
    } else {
      console.log('🗄️ Using MongoDB storage');
    }
  });
}).catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('🔌 New client connected:', socket.id);

  // Handle real-time updates (can be expanded for live score updates, announcements, etc.)
  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected:', socket.id);
  });

  // Example: Listen for score updates and broadcast to all clients
  socket.on('scoreUpdate', (data) => {
    // Broadcast the update to all connected clients
    io.emit('scoreUpdated', data);
  });

  // Example: Listen for new announcements
  socket.on('newAnnouncement', (data) => {
    io.emit('announcementAdded', data);
  });
});
