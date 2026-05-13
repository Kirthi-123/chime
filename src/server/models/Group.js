const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    avatar: String,
    groupType: {
      type: String,
      enum: ["family", "friends", "casual", "interest"],
      required: true,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        role: {
          type: String,
          enum: ["admin", "moderator", "member"],
          default: "member",
        },
        joinedAt: { type: Date, default: Date.now },
        verificationStatus: {
          type: String,
          enum: ["pending", "verified"],
          default: "pending",
        },
      },
    ],
    groupCode: {
      code: String,
      createdAt: Date,
      expiresAt: Date,
      usedBy: [mongoose.Schema.Types.ObjectId],
    },
    verificationQuestions: [
      {
        question: String,
        answer: String,
        difficulty: { type: String, enum: ["easy", "medium", "hard"] },
      },
    ],
    interests: [String],
    goals: [
      {
        goalId: mongoose.Schema.Types.ObjectId,
        title: String,
        category: String,
        deadline: Date,
        members: [mongoose.Schema.Types.ObjectId],
      },
    ],
    upcomingEvents: [
      {
        eventId: mongoose.Schema.Types.ObjectId,
        title: String,
        date: Date,
        type: String,
        suggestedBy: mongoose.Schema.Types.ObjectId,
        attendees: [mongoose.Schema.Types.ObjectId],
      },
    ],
    conflictDetection: {
      isActive: Boolean,
      conflictScore: Number,
      lastAnalyzed: Date,
      suggestions: [String],
    },
    settings: {
      isPublic: { type: Boolean, default: false },
      allowNewMembers: { type: Boolean, default: false },
      requireVerification: { type: Boolean, default: true },
      autoEventSuggestion: { type: Boolean, default: true },
      contentModerationLevel: {
        type: String,
        enum: ["strict", "moderate", "relaxed"],
        default: "moderate",
      },
    },
    lastActivity: Date,
  },
  { timestamps: true }
);

groupSchema.index({ creator: 1 });
groupSchema.index({ "members.userId": 1 });
groupSchema.index({ groupType: 1 });

module.exports = mongoose.model("Group", groupSchema);
