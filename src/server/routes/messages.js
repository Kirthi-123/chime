const express = require("express");
const Message = require("../models/Message");
const Group = require("../models/Group");
const { authMiddleware } = require("../middleware/auth");
const {
  contentModerationAlgorithm,
  moodDetectionAlgorithm,
  conflictDetectionAlgorithm,
} = require("../ai/algorithms");

const router = express.Router();

// Get messages for a group
router.get("/group/:groupId", authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find({ groupId: req.params.groupId })
      .populate("sender", "username avatar fullName")
      .sort({ createdAt: 1 })
      .limit(50);

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Send message
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { groupId, recipientId, content, messageType = "text" } = req.body;

    // Content moderation
    const moderation = contentModerationAlgorithm(content);

    const message = new Message({
      sender: req.userId,
      groupId: groupId || null,
      recipientId: recipientId || null,
      content,
      messageType,
      contentModerationScore: moderation.contentScore,
      flaggedContent: moderation.isFlagged
        ? {
            isFlagged: true,
            reason: moderation.flags.join(", "),
          }
        : null,
    });

    await message.save();
    await message.populate("sender", "username avatar fullName");

    // Detect mood
    const mood = moodDetectionAlgorithm(content);

    // Check for conflicts in group
    if (groupId) {
      const recentMessages = await Message.find({
        groupId,
        createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      });

      if (recentMessages.length > 5) {
        const conflict = conflictDetectionAlgorithm(recentMessages);

        if (conflict.hasConflict) {
          // Update group conflict detection
          await Group.findByIdAndUpdate(groupId, {
            "conflictDetection.conflictScore": conflict.conflictScore,
            "conflictDetection.lastAnalyzed": new Date(),
            "conflictDetection.suggestions": conflict.suggestions,
            "conflictDetection.isActive": true,
          });
        }
      }
    }

    res.status(201).json({
      message,
      mood,
      moderation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Edit message
router.put("/:messageId", authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;
    const message = await Message.findById(req.params.messageId);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (message.sender.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // Re-moderate edited content
    const moderation = contentModerationAlgorithm(content);

    message.content = content;
    message.isEdited = true;
    message.editedAt = new Date();
    message.contentModerationScore = moderation.contentScore;
    message.flaggedContent = moderation.isFlagged
      ? {
          isFlagged: true,
          reason: moderation.flags.join(", "),
        }
      : null;

    await message.save();
    await message.populate("sender", "username avatar fullName");

    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete message
router.delete("/:messageId", authMiddleware, async (req, res) => {
  try {
    const message = await Message.findById(req.params.messageId);

    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (message.sender.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    message.isDeleted = true;
    message.deletedAt = new Date();
    await message.save();

    res.json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark message as read
router.put("/:messageId/read", authMiddleware, async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(
      req.params.messageId,
      {
        $addToSet: {
          readBy: {
            userId: req.userId,
            readAt: new Date(),
          },
        },
      },
      { new: true }
    );

    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add reaction
router.post("/:messageId/reaction", authMiddleware, async (req, res) => {
  try {
    const { emoji } = req.body;

    const message = await Message.findByIdAndUpdate(
      req.params.messageId,
      {
        $addToSet: {
          reactions: {
            userId: req.userId,
            emoji,
            timestamp: new Date(),
          },
        },
      },
      { new: true }
    );

    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
