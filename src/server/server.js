const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const fetch = require("node-fetch");

// Load environment variables
dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

const port = process.env.PORT || 5000;

// Connect to MongoDB
const connectDB = require("./config/database");
const scheduledTasksService = require("./services/scheduledTasksService");

connectDB().catch((error) => {
  console.error("Failed to connect to database:", error);
  process.exit(1);
});

// Initialize scheduled tasks
scheduledTasksService.initializeScheduledTasks();

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

// Routes
const authRoutes = require("./routes/auth");
const messageRoutes = require("./routes/messages");
const groupRoutes = require("./routes/groups");
const eventRoutes = require("./routes/events");
const goalRoutes = require("./routes/goals");
const notificationRoutes = require("./routes/notifications");
const safetyRoutes = require("./routes/safety");

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/safety", safetyRoutes);

// News API integration
const NEWS_API_KEY = process.env.NEWS_API_KEY || "19be7e442f37458386c8cfcd9e2bd089";

app.get("/api/news", async (req, res) => {
  const { query = "", category = "general" } = req.query;

  try {
    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?category=${category}&q=${query}&apiKey=${NEWS_API_KEY}`
    );
    const data = await response.json();

    if (data.status === "ok") {
      res.json(data.articles);
    } else {
      res.status(400).json({ message: "No news found" });
    }
  } catch (error) {
    console.error("Error fetching news:", error);
    res.status(500).json({ message: "Failed to fetch news" });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});

// Real-time WebSocket connections
const activeUsers = new Map(); // Map userId to socket info

io.on("connection", (socket) => {
  console.log("New user connected:", socket.id);

  // User joins
  socket.on("user_online", (userId) => {
    activeUsers.set(userId, socket.id);
    socket.join(`user_${userId}`);
    io.emit("user_status", { userId, status: "online" });
  });

  // User leaves
  socket.on("disconnect", () => {
    for (const [userId, socketId] of activeUsers.entries()) {
      if (socketId === socket.id) {
        activeUsers.delete(userId);
        io.emit("user_status", { userId, status: "offline" });
      }
    }
    console.log("User disconnected:", socket.id);
  });

  // Join group room
  socket.on("join_group", (groupId) => {
    socket.join(`group_${groupId}`);
    io.to(`group_${groupId}`).emit("user_joined_group", { groupId });
  });

  // Send message
  socket.on("send_message", (data) => {
    const { groupId, message } = data;
    io.to(`group_${groupId}`).emit("receive_message", {
      ...message,
      timestamp: new Date(),
    });
  });

  // Call initiated
  socket.on("initiate_call", (data) => {
    const { recipientId, callerId, callType } = data;
    if (activeUsers.has(recipientId)) {
      io.to(`user_${recipientId}`).emit("incoming_call", {
        callerId,
        callType, // 'video' or 'audio'
        callersocket: socket.id,
      });
    }
  });

  // Call answered
  socket.on("answer_call", (data) => {
    const { callerId } = data;
    io.to(`user_${callerId}`).emit("call_answered", {
      recipientId: activeUsers.get(callerId),
    });
  });

  // Call rejected
  socket.on("reject_call", (data) => {
    const { callerId } = data;
    io.to(`user_${callerId}`).emit("call_rejected", {});
  });

  // End call
  socket.on("end_call", (data) => {
    const { otherUserId } = data;
    io.to(`user_${otherUserId}`).emit("call_ended", {});
  });

  // Emergency alert
  socket.on("emergency_alert", (data) => {
    const { userId, location, message, emergencyContacts } = data;
    emergencyContacts.forEach((contactId) => {
      if (activeUsers.has(contactId)) {
        io.to(`user_${contactId}`).emit("emergency_alert_received", {
          userId,
          location,
          message,
          timestamp: new Date(),
        });
      }
    });
  });

  // Typing indicator
  socket.on("typing", (data) => {
    const { groupId, userId, isTyping } = data;
    io.to(`group_${groupId}`).emit("user_typing", { userId, isTyping });
  });

  // Read receipt
  socket.on("message_read", (data) => {
    const { messageId, userId, groupId } = data;
    io.to(`group_${groupId}`).emit("message_read_receipt", { messageId, userId });
  });
});

// Start the server
server.listen(port, () => {
  console.log(`🚀 Chime Server running on http://localhost:${port}`);
  console.log(`📡 WebSocket enabled`);
});
