# Chime API Documentation

## Base URL

```
http://localhost:5000/api
```

For production, replace with your domain.

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Response Format

All responses follow this format:

```json
{
  "message": "Description",
  "data": {},
  "error": null
}
```

---

## 🔐 Authentication Endpoints

### Register User

```http
POST /auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "fullName": "John Doe",
  "interests": ["technology", "gaming"]
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "6507a1b2c3d4e5f6g7h8i9j0",
    "username": "john_doe",
    "email": "john@example.com",
    "fullName": "John Doe",
    "avatar": "https://ui-avatars.com/api/?name=John+Doe"
  }
}
```

### Login User

```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

### Get Current User

```http
GET /auth/me
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "6507a1b2c3d4e5f6g7h8i9j0",
  "username": "john_doe",
  "email": "john@example.com",
  "fullName": "John Doe",
  "friends": [...],
  "groups": [...],
  "notifications": [...]
}
```

### Update Profile

```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "bio": "Software developer & tech enthusiast",
  "phone": "+1234567890",
  "location": "San Francisco, CA",
  "interests": ["technology", "gaming", "music"]
}
```

### Set Emergency Contacts

```http
PUT /auth/emergency-contacts
Authorization: Bearer <token>
Content-Type: application/json

{
  "emergencyContacts": [
    {
      "name": "Mom",
      "phone": "+1-555-1234",
      "relation": "Mother"
    },
    {
      "name": "Best Friend",
      "phone": "+1-555-5678",
      "relation": "Friend"
    }
  ]
}
```

### Update Location

```http
PUT /auth/location
Authorization: Bearer <token>
Content-Type: application/json

{
  "latitude": 37.7749,
  "longitude": -122.4194,
  "liveLocationEnabled": true
}
```

### Block User

```http
POST /auth/block/:blockedUserId
Authorization: Bearer <token>
```

### Unblock User

```http
POST /auth/unblock/:blockedUserId
Authorization: Bearer <token>
```

---

## 💬 Message Endpoints

### Get Group Messages

```http
GET /messages/group/:groupId
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "message_id_1",
    "sender": {
      "_id": "user_id",
      "username": "john_doe",
      "fullName": "John Doe",
      "avatar": "..."
    },
    "content": "Hello everyone!",
    "contentModerationScore": 0.1,
    "createdAt": "2024-01-15T10:30:00Z",
    "readBy": [{"userId": "user_id", "readAt": "2024-01-15T10:31:00Z"}],
    "reactions": [{"userId": "user_id", "emoji": "👍"}]
  }
]
```

### Send Message

```http
POST /messages
Authorization: Bearer <token>
Content-Type: application/json

{
  "groupId": "group_id",
  "content": "Hello! How are you all doing?",
  "messageType": "text"
}
```

**Response (201):**
```json
{
  "message": { ... },
  "mood": {
    "mood": "happy",
    "confidence": 0.8
  },
  "moderation": {
    "contentScore": 0.1,
    "isFlagged": false
  }
}
```

### Edit Message

```http
PUT /messages/:messageId
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "Updated message content"
}
```

### Delete Message

```http
DELETE /messages/:messageId
Authorization: Bearer <token>
```

### Mark Message as Read

```http
PUT /messages/:messageId/read
Authorization: Bearer <token>
```

### Add Reaction

```http
POST /messages/:messageId/reaction
Authorization: Bearer <token>
Content-Type: application/json

{
  "emoji": "👍"
}
```

---

## 👥 Group Endpoints

### Create Group

```http
POST /groups
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Family Chat",
  "description": "Our family group",
  "groupType": "family",
  "interests": ["family", "events"],
  "verificationQuestions": [
    {
      "question": "What's mom's favorite color?",
      "answer": "blue",
      "difficulty": "easy"
    }
  ]
}
```

### Get User's Groups

```http
GET /groups
Authorization: Bearer <token>
```

### Get Group Details

```http
GET /groups/:groupId
Authorization: Bearer <token>
```

### Join Group with Code

```http
POST /groups/:groupId/join
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "ABC123",
  "verificationAnswers": ["blue", "John"]
}
```

### Get Friend Recommendations

```http
GET /groups/:groupId/recommendations
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "userId": "user_id",
    "username": "jane_doe",
    "matchScore": 0.85,
    "commonInterests": ["technology", "gaming"]
  }
]
```

### Update Group Settings

```http
PUT /groups/:groupId/settings
Authorization: Bearer <token>
Content-Type: application/json

{
  "settings": {
    "isPublic": false,
    "autoEventSuggestion": true,
    "contentModerationLevel": "moderate"
  }
}
```

### Leave Group

```http
POST /groups/:groupId/leave
Authorization: Bearer <token>
```

---

## 📅 Event Endpoints

### Create Event

```http
POST /events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Family Movie Night",
  "description": "Let's watch a movie together",
  "groupId": "group_id",
  "eventType": "movie",
  "dateTime": "2024-02-10T19:00:00Z",
  "location": "Home"
}
```

### Get Upcoming Events

```http
GET /events/group/:groupId
Authorization: Bearer <token>
```

### Get AI Event Suggestions

```http
POST /events/suggest/:groupId
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "title": "Valentine's Day Celebration",
    "type": "celebration",
    "suggestedDate": "2024-02-14T18:00:00Z",
    "reason": "upcoming_festival"
  }
]
```

### Respond to Event

```http
POST /events/:eventId/respond
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "accepted"
}
```

**Possible statuses:** `invited`, `accepted`, `declined`, `maybe`

---

## 🎯 Goal Endpoints

### Create Goal

```http
POST /goals
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Run 5K",
  "description": "Train to run 5 kilometers",
  "groupId": "group_id",
  "category": "fitness",
  "targetValue": 5,
  "unit": "km",
  "deadline": "2024-03-31T23:59:59Z",
  "frequency": "daily"
}
```

### Update Progress

```http
PUT /goals/:goalId/progress
Authorization: Bearer <token>
Content-Type: application/json

{
  "progressAmount": 1
}
```

**Response (200):**
```json
{
  "goal": { ... },
  "nudge": {
    "type": "behind_schedule",
    "message": "You're a bit behind schedule. Let's catch up! 💪",
    "urgency": "medium"
  }
}
```

### Get Goal Nudge

```http
GET /goals/:goalId/nudge
Authorization: Bearer <token>
```

### Get Group Goals

```http
GET /goals/group/:groupId
Authorization: Bearer <token>
```

---

## 🔔 Notification Endpoints

### Get Notifications

```http
GET /notifications
Authorization: Bearer <token>

Query parameters:
  - limit: number (default: 50)
  - skip: number (default: 0)
  - type: string (filter by type)
```

### Mark as Read

```http
PUT /notifications/:notificationId/read
Authorization: Bearer <token>
```

### Mark All as Read

```http
PUT /notifications/read-all
Authorization: Bearer <token>
```

### Get Unread Count

```http
GET /notifications/unread/count
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "count": 5
}
```

### Delete Notification

```http
DELETE /notifications/:notificationId
Authorization: Bearer <token>
```

---

## ⚠️ Safety Endpoints

### Create Report

```http
POST /safety
Authorization: Bearer <token>
Content-Type: application/json

{
  "reportedUserId": "user_id",
  "reportedMessageId": "message_id",
  "reason": "harassment",
  "description": "This user is being abusive"
}
```

**Possible reasons:** `spam`, `harassment`, `inappropriate_content`, `scam`, `hate_speech`, `violence`, `other`

### Get Reports (Admin Only)

```http
GET /safety
Authorization: Bearer <admin-token>
```

### Review Report (Admin Only)

```http
PUT /safety/:reportId/review
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "action": "suspended",
  "actionDetails": "User suspended for 7 days"
}
```

**Possible actions:** `none`, `warning`, `suspended`, `banned`

### Block User

```http
POST /safety/block
Authorization: Bearer <token>
Content-Type: application/json

{
  "blockedUserId": "user_id"
}
```

### Get Blocked Users

```http
GET /safety/blocked
Authorization: Bearer <token>
```

---

## 📰 News Endpoints

### Get News

```http
GET /news
Query parameters:
  - category: string (general, business, entertainment, health, science, sports, technology)
  - query: string (search term)
```

**Response (200):**
```json
[
  {
    "source": { "id": null, "name": "Source Name" },
    "author": "Author Name",
    "title": "News Title",
    "description": "News description",
    "url": "https://...",
    "urlToImage": "https://...",
    "publishedAt": "2024-01-15T10:30:00Z",
    "content": "Full content..."
  }
]
```

---

## 🔗 WebSocket Events

Connect to WebSocket at: `ws://localhost:5000`

### Emit Events

```javascript
// Connect and go online
socket.emit('user_online', userId);

// Join group chat
socket.emit('join_group', groupId);

// Send message
socket.emit('send_message', { groupId, message });

// Typing indicator
socket.emit('typing', { groupId, userId, isTyping: true });

// Mark message as read
socket.emit('message_read', { messageId, userId, groupId });

// Initiate call
socket.emit('initiate_call', { recipientId, callType: 'audio' });

// Answer call
socket.emit('answer_call', { callerId });

// End call
socket.emit('end_call', { otherUserId });

// Emergency alert
socket.emit('emergency_alert', { userId, location, message, emergencyContacts });
```

### Listen Events

```javascript
// Receive message
socket.on('receive_message', (message) => { ... });

// User typing
socket.on('user_typing', ({ userId, isTyping }) => { ... });

// User status
socket.on('user_status', ({ userId, status }) => { ... });

// Incoming call
socket.on('incoming_call', (data) => { ... });

// Call answered
socket.on('call_answered', () => { ... });

// Call ended
socket.on('call_ended', () => { ... });

// Emergency alert received
socket.on('emergency_alert_received', (data) => { ... });

// Message read receipt
socket.on('message_read_receipt', ({ messageId, userId }) => { ... });
```

---

## Error Responses

### 400 - Bad Request

```json
{
  "message": "Invalid input",
  "error": "Email is required"
}
```

### 401 - Unauthorized

```json
{
  "message": "Invalid or expired token"
}
```

### 403 - Forbidden

```json
{
  "message": "You don't have permission to perform this action"
}
```

### 404 - Not Found

```json
{
  "message": "Resource not found"
}
```

### 500 - Server Error

```json
{
  "message": "Internal server error",
  "error": "Detailed error message"
}
```

---

## Rate Limiting

API requests are rate-limited to prevent abuse:

- **Per IP:** 100 requests per 15 minutes
- **Per User:** 500 requests per hour

Rate limit headers in response:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1234567890
```

---

## Testing API Endpoints

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "Pass123",
    "fullName": "John Doe"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Pass123"
  }'

# Get current user
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman

1. Import the provided Postman collection
2. Set `{{base_url}}` to `http://localhost:5000/api`
3. Set `{{token}}` variable after login
4. Run requests with proper authentication

---

## Version History

- **v1.0.0** (2024-01-15) - Initial release

---

**Last Updated:** 2024  
**API Status:** ✅ Active
