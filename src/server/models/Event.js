const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
    },
    eventType: {
      type: String,
      enum: ["festival", "birthday", "anniversary", "movie", "outing", "food", "meetup", "study", "fitness", "savings", "custom"],
      required: true,
    },
    dateTime: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
      coordinates: {
        latitude: Number,
        longitude: Number,
      },
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    attendees: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        status: {
          type: String,
          enum: ["invited", "accepted", "declined", "maybe"],
          default: "invited",
        },
        respondedAt: Date,
      },
    ],
    aiSuggested: { type: Boolean, default: false },
    suggestedReason: String,
    estimatedBudget: Number,
    maxAttendees: Number,
    category: {
      type: String,
      enum: ["social", "fitness", "study", "savings", "work", "other"],
    },
    reminderSent: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["scheduled", "ongoing", "completed", "cancelled"],
      default: "scheduled",
    },
  },
  { timestamps: true }
);

eventSchema.index({ groupId: 1, dateTime: 1 });
eventSchema.index({ organizer: 1 });

module.exports = mongoose.model("Event", eventSchema);
