const express = require("express");
const Event = require("../models/Event");
const Group = require("../models/Group");
const User = require("../models/User");
const Notification = require("../models/Notification");
const { authMiddleware } = require("../middleware/auth");
const { eventSuggestionAlgorithm } = require("../ai/algorithms");

const router = express.Router();

// Create event
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, groupId, eventType, dateTime, location } =
      req.body;

    const event = new Event({
      title,
      description,
      groupId,
      eventType,
      dateTime,
      location,
      organizer: req.userId,
      attendees: [{ userId: req.userId, status: "accepted" }],
    });

    await event.save();

    // Add event to group
    if (groupId) {
      await Group.findByIdAndUpdate(groupId, {
        $push: { upcomingEvents: { eventId: event._id } },
      });

      // Notify group members
      const group = await Group.findById(groupId);
      group.members.forEach(async (member) => {
        if (member.userId.toString() !== req.userId) {
          const notification = new Notification({
            recipient: member.userId,
            type: "event",
            title: `New event: ${title}`,
            message: `${description || title}`,
            relatedEventId: event._id,
            relatedGroupId: groupId,
            priority: "normal",
          });
          await notification.save();
        }
      });
    }

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get upcoming events for a group
router.get("/group/:groupId", authMiddleware, async (req, res) => {
  try {
    const events = await Event.find({
      groupId: req.params.groupId,
      dateTime: { $gte: new Date() },
    })
      .populate("organizer", "username avatar fullName")
      .populate("attendees.userId", "username avatar fullName")
      .sort({ dateTime: 1 });

    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get AI suggestions for events
router.post("/suggest/:groupId", authMiddleware, async (req, res) => {
  try {
    const group = await Group.findById(req.params.groupId);

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    const suggestions = eventSuggestionAlgorithm(group, new Date());

    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Respond to event invitation
router.post("/:eventId/respond", authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const event = await Event.findByIdAndUpdate(
      req.params.eventId,
      {
        $set: {
          "attendees.$[elem].status": status,
          "attendees.$[elem].respondedAt": new Date(),
        },
      },
      {
        arrayFilters: [{ "elem.userId": req.userId }],
        new: true,
      }
    );

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
