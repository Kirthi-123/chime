# Chime - Quick Start Guide

## 🚀 5-Minute Quick Start

### Prerequisites Check
- Node.js v14+ installed? Run: `node --version`
- MongoDB running? Local or use Atlas
- Port 5000 & 3000 available?

### Installation Steps

#### 1. Clone or Navigate to Project
```bash
cd chime
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Setup Environment
```bash
cp .env.example .env
# Edit .env with your settings (optional for local dev)
```

#### 4. Start Application

**Option A: Both frontend & backend together**
```bash
npm run dev
```

**Option B: Separate terminals**

Terminal 1:
```bash
npm run server:dev
```

Terminal 2:
```bash
npm start
```

#### 5. Access Application
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API: http://localhost:5000/api

## 🐳 Docker Quick Start

```bash
docker-compose up -d
```

Wait 30 seconds, then open http://localhost:3000

## 📝 First-Time Setup

1. **Register a new account**
   - Username: anything
   - Email: test@example.com
   - Password: Test123!

2. **Create a group**
   - Click "Create Group"
   - Type: Family/Friends/Casual
   - Name: Whatever you like

3. **Send a message**
   - Click on your group
   - Type and send a message
   - Watch real-time updates!

4. **Try emergency mode**
   - Click the red alert button
   - Enter emergency message
   - See live location sharing

## 🔑 Key Features to Try

- **Messaging**: Send messages, see typing indicators
- **Groups**: Create different group types with AI matching
- **Events**: AI suggests events based on group type
- **Goals**: Create goals and track progress with AI nudges
- **Emergency**: One-tap safety with location sharing
- **Notifications**: Multiple notification types and channels
- **Content Moderation**: Messages analyzed in real-time
- **Mood Detection**: Messages analyzed for sentiment

## 🧪 Test Accounts

Create your own or use:
- Email: demo@chime.app
- Password: Demo123!

## 📱 Default Ports

- React Frontend: `http://localhost:3000`
- Express Backend: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017`
- WebSocket: `ws://localhost:5000`

## 🆘 Quick Troubleshooting

**"MongoDB connection failed"**
- Start MongoDB: `mongod` (or use Atlas)
- Check MONGODB_URI in .env

**"Port 5000/3000 already in use"**
- Kill process: `lsof -i :5000` then `kill -9 <PID>`
- Or change port in .env

**"npm install fails"**
- Delete node_modules: `rm -rf node_modules`
- Clear cache: `npm cache clean --force`
- Reinstall: `npm install`

**"Blank screen on localhost:3000"**
- Check console for errors (F12)
- Make sure backend is running on 5000
- Wait for build to complete

## 📚 Documentation

- **Full Setup**: See [DEPLOYMENT.md](./DEPLOYMENT.md)
- **API Reference**: See [API.md](./API.md)
- **Implementation Details**: See [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)
- **Architecture**: See [README.md](./README.md)

## 🔐 Important Security Notes

⚠️ **Development Mode Security**

For local development only:
- JWT_SECRET is a dummy value
- No HTTPS/SSL
- CORS allows all origins
- Debug logging enabled

🔒 **Before Production:**

1. Generate strong JWT_SECRET
2. Enable HTTPS/SSL
3. Configure CORS for your domain
4. Set NODE_ENV=production
5. Enable database authentication
6. Set up monitoring
7. Enable rate limiting
8. Use environment variables for secrets

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production checklist.

## 🎯 Architecture Overview

```
┌─────────────────┐
│  React Frontend │──────────┐
└─────────────────┘          │
                            │
                    ┌────────▼─────────┐
                    │  Express Server  │
                    │  + Socket.IO     │
                    └────────┬─────────┘
                            │
                    ┌────────▼─────────┐
                    │   MongoDB        │
                    │   Database       │
                    └──────────────────┘
```

## 📊 Real-Time Features

- **Messages**: Instant delivery with read receipts
- **Typing**: See who's typing in real-time
- **Calls**: Voice/video call notifications
- **Emergency**: Instant alert broadcasting
- **Notifications**: Push, email, SMS support

## 🤖 AI Features

- **Content Moderation**: Automatic message analysis
- **Mood Detection**: Sentiment analysis on messages
- **Conflict Detection**: Identifies group tensions
- **Friend Matching**: AI recommends people for groups
- **Event Suggestions**: Smart event recommendations
- **Goal Nudges**: Personalized motivation messages

## 💾 Database

Automatic collections created:
- `users` - Accounts and profiles
- `messages` - Chat messages
- `groups` - Group data
- `events` - Scheduled events
- `goals` - User goals
- `notifications` - All notifications
- `reports` - Safety reports

## 🚀 Next Steps

1. **Explore the code**: Check `src/` structure
2. **Read API docs**: Open [API.md](./API.md)
3. **Try all features**: Create groups, events, goals
4. **Test real-time**: Open in multiple browser tabs
5. **Review algorithms**: See AI implementations in `src/server/ai/`
6. **Deploy**: Follow [DEPLOYMENT.md](./DEPLOYMENT.md)

## 🎓 Learning Resources

- **Express.js**: https://expressjs.com/
- **MongoDB**: https://www.mongodb.com/docs/
- **React**: https://react.dev/
- **Socket.IO**: https://socket.io/docs/
- **JWT Auth**: https://jwt.io/

## 🐛 Debug Mode

Enable detailed logging:
```bash
DEBUG=* npm run server:dev
```

Check browser console:
Press `F12` → Console tab → Check for errors

## 📞 Support

- 🐛 Found a bug? Check [GitHub Issues](./issues)
- 💡 Have a feature idea? Create [GitHub Discussion](./discussions)
- 📖 Need help? Read [README.md](./README.md)
- 📧 Email: support@chime.app

## ⏰ Performance Tips

- Clear browser cache if facing issues
- Use Chrome DevTools to check network tab
- Monitor MongoDB connection in terminal
- Check RAM usage during testing
- Use production build for performance testing

## ✅ Verification Checklist

After starting the app, verify:

- [ ] Frontend loads at http://localhost:3000
- [ ] Can register new account
- [ ] Can login successfully
- [ ] WebSocket connected (check console)
- [ ] Can send messages
- [ ] Messages appear in real-time
- [ ] Typing indicator works
- [ ] Can create groups
- [ ] Can create events
- [ ] Can set goals
- [ ] Notifications working

## 🎉 You're Ready!

Everything is set up and ready to go. Start building amazing features on top of Chime!

---

**Version:** 1.0.0  
**Last Updated:** January 2024  
**Status:** ✅ Production Ready
