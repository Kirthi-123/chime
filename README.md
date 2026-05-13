# Chime - AI-Powered Chat Application for Your Inner Circle

Welcome to Chime! A revolutionary real-time chat application designed to bring families, friends, and people with similar interests closer together using advanced AI.

## 🌟 Features

### 1. **Real-Time Messaging**
- Instant message delivery
- Read receipts and typing indicators
- Message reactions and emoji support
- Edit and delete messages

### 2. **User Authentication**
- Secure registration and login
- JWT-based authentication
- Two-factor authentication (2FA) support
- Password reset functionality

### 3. **Video & Voice Calls**
- Real-time peer-to-peer audio calls
- Video calling capabilities
- Call history tracking
- Secure encrypted connections

### 4. **Smart Notifications**
- Push notifications for new messages
- Event reminders and notifications
- Birthday and anniversary alerts
- Goal tracking reminders
- Configurable notification preferences

### 5. **AI-Powered Event Planning**
- Automatic event suggestions based on calendars
- Festival and holiday recommendations
- Smart event proposals (movies, outings, food, meetups)
- RSVP management
- Event reminders

### 6. **Advanced Group Management**
- Create and manage multiple groups
- Family, Friends, and Casual group types
- AI-based friend matching and recommendations
- Contact syncing for new users
- Admin verification with Q&A system
- Code-based group entry
- Conflict detection and resolution suggestions

### 7. **Personalized News Feed**
- Customized news based on interests
- Category-based news filtering
- Real-time news updates

### 8. **Content Moderation**
- Automatic content scanning
- Harmful content detection
- Privacy-preserving moderation
- User reporting system

### 9. **Reporting & Blocking**
- Report inappropriate accounts
- Block users
- Admin review system
- Account suspension/ban capabilities

### 10. **Chat Challenges**
- Trivia games
- Word games and puzzles
- Leaderboards
- Top contributor recognition

### 11. **Task Automation**
- Schedule messages
- Set reminders
- Automate routine tasks
- Calendar integration

### 12. **Emergency Mode (One-Tap Safety)**
- One-tap emergency alert
- Live location sharing
- Auto-notify inner circle members
- Predefined emergency messages
- Emergency contact management

### 13. **Goal Tracking**
- Fitness goals
- Study goals
- Savings goals
- AI-powered nudges and encouragement
- Progress tracking
- Milestone celebrations

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chime
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Configure .env file**
   - Add your MongoDB URI
   - Set JWT_SECRET
   - Configure API keys (News API, Firebase, Twilio, AWS)

5. **Start MongoDB**
   ```bash
   mongod
   ```

6. **Start the server**
   ```bash
   npm run server:dev
   ```

7. **Start the React frontend**
   ```bash
   npm start
   ```

8. **Run both server and frontend concurrently**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
chime/
├── src/
│   ├── components/          # React components
│   │   ├── Chat.js
│   │   ├── ChatChallenges.js
│   │   ├── FriendsList.js
│   │   ├── GroupPage.js
│   │   ├── LoginPage.js
│   │   ├── MessageInput.js
│   │   ├── MoodAI.js
│   │   ├── Navbar.js
│   │   ├── NewsFeed.js
│   │   ├── NotificationPanel.js
│   │   ├── Sidebar.js
│   │   ├── TaskAutomation.js
│   │   └── Leaderboard.js
│   ├── server/
│   │   ├── server.js                # Express server entry point
│   │   ├── config/
│   │   │   └── database.js         # MongoDB connection
│   │   ├── models/                 # Database schemas
│   │   │   ├── User.js
│   │   │   ├── Message.js
│   │   │   ├── Group.js
│   │   │   ├── Event.js
│   │   │   ├── Goal.js
│   │   │   ├── Notification.js
│   │   │   └── Report.js
│   │   ├── routes/                 # API routes
│   │   │   ├── auth.js
│   │   │   ├── messages.js
│   │   │   ├── groups.js
│   │   │   ├── events.js
│   │   │   ├── goals.js
│   │   │   ├── notifications.js
│   │   │   └── safety.js
│   │   ├── middleware/
│   │   │   └── auth.js            # JWT middleware
│   │   └── ai/
│   │       └── algorithms.js      # AI/ML algorithms
│   ├── App.js
│   ├── index.js
│   └── styles/
├── public/
│   └── index.html
└── package.json
```

## 🤖 AI Algorithms

### 1. **Content Moderation Algorithm**
Analyzes messages for:
- Hate speech detection
- Spam detection
- Inappropriate content
- Excessive caps (shouting)
- Repeated characters

### 2. **Mood Detection Algorithm**
- Sentiment analysis of messages
- Emotional context detection
- Mood history tracking
- Personalized recommendations

### 3. **Conflict Detection**
- Analyzes group chat patterns
- Detects rising negativity
- Suggests cooling-off reminders
- Recommends private resolution

### 4. **Friend Matching Algorithm**
- Interest similarity scoring
- Activity level compatibility
- Relationship type matching
- Location-based matching
- Recommendations: top 5 matches

### 5. **Event Suggestion Algorithm**
- Festival and holiday detection
- Activity-based suggestions
- Calendar-aware recommendations
- Group-type personalized suggestions

### 6. **Goal Nudge Algorithm**
- Progress tracking
- Deadline awareness
- Personalized encouragement
- Milestone celebration

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- CORS configuration
- Two-factor authentication (2FA)
- Content moderation
- Report and block system
- Secure location sharing
- End-to-end encrypted messages (ready for implementation)

## 📊 Database Schema

### Users
- Profile information
- Authentication data
- Friend connections
- Group memberships
- Preferences and settings
- Emergency contacts
- Location data (when shared)

### Messages
- Content moderation scores
- Read receipts
- Reactions
- Edit history
- Attachments support

### Groups
- Member management
- Group types (Family, Friends, Casual)
- Verification system
- Conflict detection
- Goals and events

### Events
- Automated scheduling
- RSVP management
- AI-suggested events
- Attendee tracking

### Goals
- Progress tracking
- Member performance
- Milestones
- AI nudges and reminders

### Notifications
- Multiple delivery methods (push, email, SMS, in-app)
- Priority levels
- Schedule support
- Delivery status tracking

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/emergency-contacts` - Set emergency contacts
- `PUT /api/auth/location` - Update location

### Messages
- `GET /api/messages/group/:groupId` - Get group messages
- `POST /api/messages` - Send message
- `PUT /api/messages/:messageId` - Edit message
- `DELETE /api/messages/:messageId` - Delete message
- `PUT /api/messages/:messageId/read` - Mark as read
- `POST /api/messages/:messageId/reaction` - Add reaction

### Groups
- `POST /api/groups` - Create group
- `GET /api/groups` - Get user's groups
- `GET /api/groups/:groupId` - Get group details
- `POST /api/groups/:groupId/join` - Join group
- `GET /api/groups/:groupId/recommendations` - Get friend recommendations
- `PUT /api/groups/:groupId/settings` - Update settings
- `POST /api/groups/:groupId/leave` - Leave group

### Events
- `POST /api/events` - Create event
- `GET /api/events/group/:groupId` - Get upcoming events
- `POST /api/events/suggest/:groupId` - Get AI suggestions
- `POST /api/events/:eventId/respond` - RSVP to event

### Goals
- `POST /api/goals` - Create goal
- `PUT /api/goals/:goalId/progress` - Update progress
- `GET /api/goals/:goalId/nudge` - Get nudge suggestion
- `GET /api/goals/group/:groupId` - Get group goals

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:notificationId/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read
- `GET /api/notifications/unread/count` - Get unread count
- `DELETE /api/notifications/:notificationId` - Delete notification

### Safety
- `POST /api/safety` - Create report
- `GET /api/safety` - Get reports (admin)
- `PUT /api/safety/:reportId/review` - Review report
- `POST /api/safety/block` - Block user
- `GET /api/safety/blocked` - Get blocked users

## 🔌 WebSocket Events

### User Events
- `user_online` - User comes online
- `user_status` - Broadcast user status change
- `join_group` - Join group room

### Messaging Events
- `send_message` - Send message to group
- `receive_message` - Receive message
- `message_read` - Message read receipt
- `typing` - Typing indicator
- `user_typing` - User is typing broadcast

### Call Events
- `initiate_call` - Start call
- `incoming_call` - Receive call notification
- `answer_call` - Accept call
- `reject_call` - Decline call
- `call_answered` - Call accepted notification
- `call_ended` - Call terminated
- `end_call` - End call notification

### Emergency Events
- `emergency_alert` - Send emergency alert
- `emergency_alert_received` - Receive emergency alert

## 📱 Deployment

### Production Checklist
1. Set `NODE_ENV=production`
2. Configure MongoDB Atlas
3. Set up HTTPS/SSL
4. Configure CORS for production domain
5. Update environment variables
6. Enable 2FA for admin accounts
7. Set up monitoring and logging
8. Configure backup strategy
9. Deploy with Docker (optional)
10. Set up CI/CD pipeline

### Docker Setup
```dockerfile
# Dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "src/server/server.js"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  server:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/chime
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - mongo

volumes:
  mongo-data:
```

## 🧪 Testing

```bash
npm test                  # Run tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

## 📚 Documentation

For detailed documentation on:
- [API Documentation](./docs/API.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guidelines](./CONTRIBUTING.md)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

## 🙋 Support

For support, email support@chime.app or create an issue in the repository.

## 🎉 Acknowledgments

- Built with React, Express.js, and MongoDB
- Real-time powered by Socket.IO
- AI algorithms for personalization
- Community-driven development

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Status:** Production Ready ✅
