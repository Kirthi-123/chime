const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema(
  {
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
    },
    title: {
      type: String,
      required: true,
    },
    description: String,
    category: {
      type: String,
      enum: ["fitness", "study", "savings", "health", "hobby"],
      required: true,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        targetValue: Number,
        currentValue: Number,
        progress: Number,
        milestones: [
          {
            milestone: String,
            targetDate: Date,
            achieved: Boolean,
            achievedDate: Date,
          },
        ],
      },
    ],
    targetValue: Number,
    currentValue: Number,
    unit: String, // kg, pages, dollars, hours, etc.
    deadline: Date,
    startDate: Date,
    frequency: {
      type: String,
      enum: ["daily", "weekly", "monthly", "custom"],
    },
    reminderFrequency: {
      type: String,
      enum: ["daily", "weekly", "never"],
      default: "weekly",
    },
    rewards: [
      {
        milestone: String,
        reward: String,
      },
    ],
    status: {
      type: String,
      enum: ["active", "paused", "completed", "failed"],
      default: "active",
    },
    aiNudges: [
      {
        message: String,
        sentAt: Date,
        userId: mongoose.Schema.Types.ObjectId,
      },
    ],
  },
  { timestamps: true }
);

goalSchema.index({ groupId: 1 });
goalSchema.index({ "members.userId": 1 });

module.exports = mongoose.model("Goal", goalSchema);
