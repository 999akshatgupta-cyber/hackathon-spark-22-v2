# Hackathon Dashboard Backend

A real-time Node.js Express backend for managing hackathon dashboards with JWT authentication, role-based access control, and Socket.IO for real-time updates.

## 🚀 Quick Start (In-Memory Mode)

The backend automatically falls back to in-memory storage when MongoDB is not available, allowing immediate testing without database setup:

```bash
cd backend
npm install
npm run dev
```

**Expected output:**
```
❌ MongoDB connection failed: [error message]
🔄 Switching to in-memory fallback mode for testing...
🌱 Seeding in-memory database...
✅ In-memory database seeded
🚀 Server running on http://localhost:5000
💾 Using in-memory storage (fallback mode)
```

## Features

- **Automatic Fallback**: Uses in-memory storage when MongoDB connection fails
- **JWT Authentication**: Secure signup/signin with JSON Web Tokens
- **Role-Based Access Control**: Organizer (admin) and Participant roles
- **Real-Time Updates**: Socket.IO integration for live dashboard features
- **MongoDB Integration**: Cloud database with Mongoose ODM (when available)
- **RESTful API**: Clean and organized endpoints
- **Input Validation**: Comprehensive validation and error handling
- **CORS Enabled**: Configured for frontend integration

## Project Structure

```
backend/
├── server.js (main entry point)
├── config/
│   └── db.js (MongoDB connection)
├── models/
│   ├── User.js
│   ├── Team.js
│   ├── Announcement.js
│   └── Rule.js
├── routes/
│   ├── auth.js
│   ├── teams.js
│   ├── announcements.js
│   └── rules.js
├── controllers/
│   ├── authController.js
│   ├── teamsController.js
│   ├── announcementsController.js
│   └── rulesController.js
├── middleware/
│   └── auth.js (JWT verification & role-based access)
├── .env.example
├── seed.js
├── package.json
└── README.md
```

### Sample Data (Fallback Mode)

When using in-memory storage, the server automatically seeds sample data:

**Users:**
- Organizer: `organizer@test.com` / `organizer123`
- Participant: `participant@test.com` / `participant123`

**Teams (sorted by score):**
- Web Warriors (Web, score: 100)
- AI Avengers (ML, score: 95)
- Design Dreamers (Design, score: 92)
- Code Craze (Web, score: 88)
- ML Minds (ML, score: 85)

**Rules:**
- No hardcoded solutions
- Submissions must be original
- Respect the deadline

**Announcements:**
- Welcome to Hackathon 2025!

## Setup Instructions (MongoDB)

### 1. Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier available)

### 2. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account and cluster
3. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/hackathon`)

### 3. Installation

```bash
cd backend
npm install
```

### 4. Environment Configuration

```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/hackathon
JWT_SECRET=your_jwt_secret_key_12345
PORT=5000
FRONTEND_URL=http://localhost:8082
NODE_ENV=development
```

### 5. Seed Database (Optional)

Load sample data:
```bash
node seed.js
```

### 6. Start Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
🌐 Frontend URL: http://localhost:8082
```

## API Endpoints

### Authentication
- `POST /auth/signup` - Register user
- `POST /auth/signin` - Login user

### Teams
- `GET /teams` - Get all teams (optional: `?domain=Web|ML|Design`)
- `POST /teams/admin/update-score` - Update team score (Admin only)

### Announcements
- `GET /announcements` - Get all announcements
- `POST /announcements/admin/announcement` - Create announcement (Admin only)

### Rules
- `GET /rules` - Get all rules
- `POST /rules/admin/rule` - Create rule (Admin only)

### Health Check
- `GET /health` - Server status

## Sample Data (after seeding)

### Users
- **Organizer**: `organizer@test.com` / `organizer123`
- **Participant**: `participant@test.com` / `participant123`

### Teams
- Web Warriors (Web, score: 100)
- ML Minds (ML, score: 85)
- Design Dreamers (Design, score: 92)
- Code Craze (Web, score: 88)
- AI Avengers (ML, score: 95)

## Testing with cURL

### Signup
```bash
curl -X POST http://localhost:5000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123","role":"participant"}'
```

### Signin
```bash
curl -X POST http://localhost:5000/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'
```

### Get Teams
```bash
curl http://localhost:5000/teams
```

### Get Teams by Domain
```bash
curl "http://localhost:5000/teams?domain=Web"
```

### Get Announcements
```bash
curl http://localhost:5000/announcements
```

### Get Rules
```bash
curl http://localhost:5000/rules
```

## Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: 7-day expiration
- **Input Validation**: Email format, password length, required fields
- **Role-Based Access**: Admin routes protected
- **CORS**: Configured for specific frontend URL
- **Error Handling**: Comprehensive error responses

## Real-Time Features

The backend includes Socket.IO for real-time updates:
- Live score updates
- Instant announcement broadcasts
- Real-time leaderboard refreshes

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin resource sharing
- **socket.io**: Real-time communication
- **dotenv**: Environment variables

## Error Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
