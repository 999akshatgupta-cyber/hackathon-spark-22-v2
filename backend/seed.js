require('dotenv').config();
const connectDB = require('./config/db');

// Import models after connection attempt
let User, Team, Announcement, Rule;

const seedDatabase = async () => {
  try {
    // Connect to database (or set fallback mode)
    await connectDB();

    // Now import models (they will use appropriate storage based on USE_FALLBACK)
    User = require('./models/User')();
    Team = require('./models/Team')();
    Announcement = require('./models/Announcement')();
    Rule = require('./models/Rule')();

    console.log('🌱 Seeding database...');

    // Clear existing data
    await User.deleteMany();
    await Team.deleteMany();
    await Announcement.deleteMany();
    await Rule.deleteMany();

    // Hash password for sample users
    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    const organizerPassword = await bcrypt.hash('organizer123', salt);
    const participantPassword = await bcrypt.hash('participant123', salt);

    // Create sample users
    const organizer = await User.create({
      email: 'organizer@test.com',
      password: organizerPassword,
      role: 'organizer'
    });

    const participant = await User.create({
      email: 'participant@test.com',
      password: participantPassword,
      role: 'participant'
    });

    console.log('✅ Sample users created');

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

    await Team.insertMany(teamsData);
    console.log('✅ Sample teams created');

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
    console.log('✅ Sample rules created');

    // Create sample announcement
    const announcement = await Announcement.create({
      title: 'Welcome to Hackathon 2025!',
      content: 'We are excited to have you all here. The hackathon officially begins now. Good luck to all participants!',
      createdBy: 'organizer@test.com'
    });

    console.log('✅ Sample announcement created');

    console.log('🎉 Database seeded successfully!');
    console.log('\nSample login credentials:');
    console.log('Organizer: organizer@test.com / organizer123');
    console.log('Participant: participant@test.com / participant123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    process.exit();
  }
};

// Run the seed function
seedDatabase();
