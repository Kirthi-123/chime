// server/models/User.js

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    fullName: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
      default: null,
    },
    bio: {
      type: String,
      maxlength: 500,
    },
    phone: {
      type: String,
    },
    dateOfBirth: {
      type: Date,
    },
    location: {
      type: String,
    },
    interests: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ["online", "offline", "away"],
      default: "offline",
    },
    lastSeen: {
      type: Date,
      default: Date.now,
    },
    emergencyContacts: [
      {
        name: String,
        phone: String,
        relation: String,
      },
    ],
    liveLocationEnabled: {
      type: Boolean,
      default: false,
    },
    currentLocation: {
      latitude: Number,
      longitude: Number,
      timestamp: Date,
    },
    notificationPreferences: {
      pushNotifications: { type: Boolean, default: true },
      emailNotifications: { type: Boolean, default: false },
      soundEnabled: { type: Boolean, default: true },
      silentHours: {
        start: String, // HH:MM format
        end: String,
      },
    },
    blockedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    friends: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    groups: [{ type: mongoose.Schema.Types.ObjectId, ref: "Group" }],
    receivedFriendRequests: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ],
    sentFriendRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    moodHistory: [
      {
        mood: String,
        timestamp: { type: Date, default: Date.now },
        context: String,
      },
    ],
    goals: [
      {
        type: String,
        category: String, // fitness, study, savings
        progress: Number,
        deadline: Date,
      },
    ],
    preferences: {
      theme: { type: String, enum: ["light", "dark"], default: "light" },
      language: { type: String, default: "en" },
      aiPersonality: {
        type: String,
        enum: ["family", "friends", "casual"],
        default: "friends",
      },
    },
    accountStatus: {
      type: String,
      enum: ["active", "suspended", "deleted"],
      default: "active",
    },
    twoFactorEnabled: { type: Boolean, default: false },
    twoFactorSecret: String,
    verificationToken: String,
    passwordResetToken: String,
    passwordResetExpires: Date,
  },
  { timestamps: true }
);

// Hash password before saving user
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Password match method
userSchema.methods.matchPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

// Remove password from response
userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.twoFactorSecret;
  delete obj.verificationToken;
  delete obj.passwordResetToken;
  return obj;
};

const User = mongoose.model("User", userSchema);
module.exports = User;
