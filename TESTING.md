# Chime - Testing Guide

## 🧪 Testing Overview

This guide helps you test all Chime features comprehensively.

## 📋 Test Environment Setup

### Prerequisites
- Application running (`npm run dev`)
- Browser: Chrome/Firefox with DevTools open (F12)
- MongoDB running
- Two browser windows/tabs for testing communication

## 🔐 Authentication Testing

### Test Case 1: User Registration
```
1. Navigate to http://localhost:3000
2. Click "Register"
3. Fill form:
   - Username: testuser123
   - Email: test@example.com
   - Full Name: Test User
   - Interests: technology, gaming
   - Password: Test123!
4. Click Register
5. Expected: Redirected to dashboard, token saved
6. Check: localStorage has "token"
```

### Test Case 2: User Login
```
1. Click Logout if logged in
2. Click Login
3. Enter:
   - Email: test@example.com
   - Password: Test123!
4. Click Login
5. Expected: Redirected to dashboard
6. Check: User info shows in navbar
```

### Test Case 3: Profile Update
```
1. Go to Settings/Profile
2. Update:
   - Bio: "Software developer"
   - Phone: +1-555-1234
   - Location: San Francisco
3. Click Save
4. Verify changes saved
```

## 💬 Messaging Testing

### Test Case 4: Create Group
```
1. Click "Create Group"
2. Fill form:
   - Name: Test Family
   - Type: Family
   - Interests: family, events
3. Click Create
4. Expected: Group created, redirected to group chat
```

### Test Case 5: Send Message
```
1. In group chat, type: "Hello everyone!"
2. Click Send
3. Expected:
   - Message appears immediately
   - Shows sender name and timestamp
   - No moderation warning (safe content)
```

### Test Case 6: Real-Time Messaging
```
1. Open same group in two browser tabs
2. Send message in Tab 1
3. Expected: Message appears in Tab 2 instantly
4. Check WebSocket connection in console
```

### Test Case 7: Typing Indicator
```
1. Open chat in two tabs
2. Start typing in Tab 1
3. Expected: Tab 2 shows "typing indicator"
4. Stop typing
5. Expected: Indicator disappears
```

### Test Case 8: Read Receipts
```
1. Send message in Tab 1
2. Click on message in Tab 2
3. Expected: Tab 1 shows message marked as read (✓✓)
```

### Test Case 9: Message Reactions
```
1. Right-click or click emoji on message
2. Select emoji reaction (👍)
3. Expected: Reaction appears on message
4. Verify visible in other tabs
```

### Test Case 10: Edit Message
```
1. Send message: "Original text"
2. Click edit (if available)
3. Change to: "Edited text"
4. Click Save
5. Expected: Message updated, shows "(edited)" label
```

### Test Case 11: Delete Message
```
1. Send test message
2. Click delete button
3. Confirm deletion
4. Expected: Message marked as deleted
```

## 🤖 Content Moderation Testing

### Test Case 12: Content Flagging
```
1. Send message with flagged content: "hate spam kill"
2. Expected: Message shows warning ⚠️
3. Check moderation score > 0.5
```

### Test Case 13: Excessive Caps
```
1. Send message: "HELLO EVERYONE!!!"
2. Check console for moderation scoring
3. Expected: Flagged for excessive caps
```

## 👥 Group Management Testing

### Test Case 14: Join Group with Code
```
1. Get group code from group creator
2. Click "Join Group"
3. Enter code
4. Click Join
5. Expected: Added to group members
6. Can see group messages
```

### Test Case 15: AI Friend Recommendations
```
1. Open group
2. Click "Recommended Friends"
3. Expected: List of users with match scores
4. Each shows common interests
5. Match scores between 0-1
```

### Test Case 16: Leave Group
```
1. Open group
2. Click "Leave Group"
3. Confirm
4. Expected: Removed from group
5. Can't see messages anymore
```

## 📅 Event Testing

### Test Case 17: Create Event
```
1. Click "Create Event" in group
2. Fill form:
   - Title: Movie Night
   - Type: Movie
   - Date/Time: 2024-02-20 19:00
   - Location: Home
3. Click Create
4. Expected: Event appears in group
```

### Test Case 18: AI Event Suggestions
```
1. Click "Event Suggestions"
2. Expected: Suggested events based on:
   - Upcoming festivals
   - Group type
   - Member interests
```

### Test Case 19: RSVP to Event
```
1. Click on event
2. Click "Accept"
3. Expected: Status changes to "Accepted"
4. Shows in attendee list
5. Creator notified
```

## 🎯 Goal Testing

### Test Case 20: Create Goal
```
1. Click "Create Goal"
2. Fill form:
   - Title: Run 5K
   - Category: Fitness
   - Target: 5 km
   - Deadline: 2024-03-31
3. Click Create
4. Expected: Goal appears with 0% progress
```

### Test Case 21: Update Goal Progress
```
1. Click on goal
2. Add progress: 1 km
3. Click "Update Progress"
4. Expected:
   - Progress updates to 20%
   - Progress bar reflects change
   - Check if nudge appears
```

### Test Case 22: Goal Nudge
```
1. View goal with 0% progress
2. Click "Get Nudge"
3. Expected: AI generates personalized message
4. Message shows motivation/reminder
```

## 🔔 Notification Testing

### Test Case 23: Notification Creation
```
1. Invite user to group
2. Create event in group
3. Expected: Notifications appear for all members
```

### Test Case 24: Notification Types
Test each type:
- Message notification
- Event notification
- Birthday notification
- Goal reminder
- System notification

### Test Case 25: Mark as Read
```
1. Click notification
2. Expected: Mark as read
3. Badge disappears
4. List updates
```

## 🆘 Safety Features Testing

### Test Case 26: Block User
```
1. Go to user's profile
2. Click "Block"
3. Expected:
   - User added to blocklist
   - Can't see their messages
   - Can't contact them
```

### Test Case 27: Report User
```
1. Click "Report" on user
2. Select reason: Harassment
3. Add description
4. Click Report
5. Expected: Report submitted (confirmation message)
```

### Test Case 28: Emergency Mode
```
1. Click Emergency Alert button
2. Enter message: "I need help!"
3. Expected:
   - Location permission requested
   - Alert sent to emergency contacts
   - Shows "Alert sent" message
```

## 📰 News Feed Testing

### Test Case 29: Load News
```
1. Go to News section
2. Expected: News articles appear
3. Can filter by category
4. Can search news
```

## ⚙️ Settings Testing

### Test Case 30: Update Preferences
```
1. Go to Settings
2. Update:
   - Theme: Dark mode
   - Language: En
   - AI Personality: Friends
3. Click Save
4. Expected: Changes applied immediately
```

## 🔗 Real-Time Communication Testing

### Test Case 31: Call Notification
```
1. Click "Audio Call" button
2. Expected: Recipient gets call notification
3. Can accept or reject
```

### Test Case 32: WebSocket Connection
```
1. Open DevTools → Network → WS
2. Expected: Socket.IO connection active
3. See ping/pong messages
```

## 🎯 Comprehensive User Flow

### Complete User Journey
```
1. Register new account
2. Create first group
3. Add friends to group
4. Send messages
5. Create event for group
6. Create goal with group
7. Invite user to group
8. Receive and respond to notifications
9. View goal progress
10. Trigger emergency mode
```

## 📊 Performance Testing

### Test Case 33: Large Message Load
```
1. Send 100 messages rapidly
2. Check:
   - All messages appear
   - No lag
   - WebSocket handles load
   - CPU usage reasonable
```

### Test Case 34: Concurrent Users
```
1. Open app in 3+ tabs
2. All log in as different users
3. Send messages across groups
4. Expected: All receive messages
5. No data corruption
```

## 🐛 Error Handling Testing

### Test Case 35: Network Disconnection
```
1. Go offline (disable network)
2. Try sending message
3. Expected: Error message shown
4. Go online
5. Expected: Automatic reconnection
```

### Test Case 36: Invalid Input
```
1. Try registering with:
   - Empty email
   - Short password (< 6 chars)
   - Duplicate username
2. Expected: Validation error shown
```

## 📱 Browser Compatibility Testing

Test on:
- [x] Chrome (latest)
- [x] Firefox (latest)
- [x] Safari (if available)
- [x] Edge (if available)

## 🧠 AI Algorithm Testing

### Test Case 37: Mood Detection
```
1. Send messages with emotions:
   - Happy: "I'm so excited!"
   - Sad: "I'm feeling terrible"
   - Neutral: "It's raining"
2. Check console for mood scoring
3. Expected: Correct mood detected
```

### Test Case 38: Conflict Detection
```
1. In group, send multiple negative messages:
   - "This is wrong"
   - "I disagree"
   - "That's terrible"
2. Expected: Conflict score increases
3. Suggestions appear
```

### Test Case 39: Friend Matching
```
1. Create users with shared interests
2. Get recommendations
3. Expected: Users with matching interests rank higher
```

## 📋 Regression Testing Checklist

After each update, test:
- [ ] User registration and login
- [ ] Message sending and receiving
- [ ] Real-time updates
- [ ] Group creation and management
- [ ] Events and RSVPs
- [ ] Goals and progress
- [ ] Notifications
- [ ] Safety features
- [ ] Content moderation
- [ ] WebSocket connection
- [ ] Database operations

## 🚀 Load Testing

### Using Apache Bench (ab):
```bash
ab -n 1000 -c 10 http://localhost:5000/api/health
```

### Using Artillery:
```bash
npm install -g artillery
artillery quick --count 100 --num 1000 http://localhost:5000/api/health
```

## 📊 Test Results Template

```
Test Case: [Number and Name]
Status: PASS / FAIL / PARTIAL
Date: [Date]
Tester: [Name]
Browser: [Browser and Version]
Notes:
- What worked:
- What failed:
- Steps to reproduce:
```

## ✅ Verification Checklist

Complete testing verified:
- [ ] All 39+ test cases passed
- [ ] No console errors
- [ ] WebSocket connected
- [ ] Database operations successful
- [ ] Real-time features working
- [ ] AI algorithms functioning
- [ ] Security features active
- [ ] Error handling robust
- [ ] Performance acceptable
- [ ] UI responsive

## 🎯 Success Criteria

Application is ready when:
1. All test cases pass
2. No critical errors in console
3. Real-time features work (< 100ms latency)
4. All API endpoints respond
5. Database persists data correctly
6. WebSocket stable
7. Security measures in place
8. Load handling adequate

## 📞 Reporting Issues

If test fails:
1. Note exact steps to reproduce
2. Check browser console (F12)
3. Check server logs
4. Screenshot error message
5. Report with test case number

---

**Testing Status:** ✅ Ready  
**Version:** 1.0.0  
**Last Updated:** January 2024
