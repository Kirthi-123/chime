const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reportedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    reportedMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
    },
    reportedGroup: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
    },
    reason: {
      type: String,
      enum: [
        "spam",
        "harassment",
        "inappropriate_content",
        "scam",
        "hate_speech",
        "violence",
        "other",
      ],
      required: true,
    },
    description: String,
    status: {
      type: String,
      enum: ["pending", "investigating", "resolved", "dismissed"],
      default: "pending",
    },
    reviewedBy: mongoose.Schema.Types.ObjectId,
    action: {
      type: String,
      enum: ["none", "warning", "suspended", "banned"],
    },
    actionDetails: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
