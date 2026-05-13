const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
    },
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    content: {
      type: String,
      required: true,
    },
    messageType: {
      type: String,
      enum: ["text", "image", "video", "file", "call", "event"],
      default: "text",
    },
    attachments: [
      {
        type: String,
        url: String,
        mimeType: String,
      },
    ],
    isEdited: { type: Boolean, default: false },
    editedAt: Date,
    contentModerationScore: {
      type: Number,
      min: 0,
      max: 1,
    },
    flaggedContent: {
      isFlagged: Boolean,
      reason: String,
      reviewedBy: mongoose.Schema.Types.ObjectId,
    },
    reactions: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        emoji: String,
        timestamp: Date,
      },
    ],
    readBy: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        readAt: Date,
      },
    ],
    isDeleted: { type: Boolean, default: false },
    deletedAt: Date,
  },
  { timestamps: true }
);

messageSchema.index({ groupId: 1, createdAt: -1 });
messageSchema.index({ sender: 1, createdAt: -1 });

module.exports = mongoose.model("Message", messageSchema);
