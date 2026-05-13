const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: [
        "message",
        "call",
        "event",
        "friend_request",
        "group_invite",
        "goal_reminder",
        "emergency",
        "system",
        "birthday",
      ],
      required: true,
    },
    title: String,
    message: String,
    icon: String,
    relatedUserId: mongoose.Schema.Types.ObjectId,
    relatedGroupId: mongoose.Schema.Types.ObjectId,
    relatedEventId: mongoose.Schema.Types.ObjectId,
    actionUrl: String,
    isRead: { type: Boolean, default: false },
    readAt: Date,
    priority: {
      type: String,
      enum: ["low", "normal", "high", "urgent"],
      default: "normal",
    },
    deliveryStatus: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
    deliveryMethod: {
      type: String,
      enum: ["push", "email", "in-app", "sms"],
      default: "push",
    },
    schedule: Date, // For scheduled notifications
  },
  { timestamps: true }
);

notificationSchema.index({ recipient: 1, createdAt: -1 });
notificationSchema.index({ isRead: 1 });

module.exports = mongoose.model("Notification", notificationSchema);
