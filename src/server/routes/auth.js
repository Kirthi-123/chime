const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { authMiddleware } = require("../middleware/auth");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, email, password, fullName, interests = [] } = req.body;

    // Validate input
    if (!username || !email || !password || !fullName) {
      return res.status(400).json({
        message: "Username, email, password, and fullName are required",
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create new user
    const user = new User({
      username,
      email,
      password,
      fullName,
      interests,
      avatar: `https://ui-avatars.com/api/?name=${fullName}&background=random`,
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET || "chime_secret_key",
      { expiresIn: "30d" }
    );

    res.status(201).json({
      message: "User registered successfully",
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await user.matchPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Update last seen
    user.lastSeen = new Date();
    user.status = "online";
    await user.save();

    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      process.env.JWT_SECRET || "chime_secret_key",
      { expiresIn: "30d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current user
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .populate("friends")
      .populate("groups")
      .populate("blockedUsers");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user profile
router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const { fullName, bio, phone, dateOfBirth, location, interests, avatar } =
      req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        fullName,
        bio,
        phone,
        dateOfBirth,
        location,
        interests,
        avatar,
      },
      { new: true }
    );

    res.json({ message: "Profile updated", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Set emergency contacts
router.put("/emergency-contacts", authMiddleware, async (req, res) => {
  try {
    const { emergencyContacts } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { emergencyContacts },
      { new: true }
    );

    res.json({ message: "Emergency contacts updated", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update location
router.put("/location", authMiddleware, async (req, res) => {
  try {
    const { latitude, longitude, liveLocationEnabled } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        currentLocation: {
          latitude,
          longitude,
          timestamp: new Date(),
        },
        liveLocationEnabled,
      },
      { new: true }
    );

    res.json({ message: "Location updated", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Block user
router.post("/block/:blockedUserId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $addToSet: { blockedUsers: req.params.blockedUserId } },
      { new: true }
    );

    res.json({ message: "User blocked", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Unblock user
router.post("/unblock/:blockedUserId", authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.userId,
      { $pull: { blockedUsers: req.params.blockedUserId } },
      { new: true }
    );

    res.json({ message: "User unblocked", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
