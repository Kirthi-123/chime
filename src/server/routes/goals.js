const express = require("express");
const Goal = require("../models/Goal");
const Group = require("../models/Group");
const Notification = require("../models/Notification");
const { authMiddleware } = require("../middleware/auth");
const { goalNudgeAlgorithm } = require("../ai/algorithms");

const router = express.Router();

// Create goal
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      groupId,
      title,
      description,
      category,
      targetValue,
      unit,
      deadline,
      frequency,
      members: initialMembers = [],
    } = req.body;

    const goal = new Goal({
      groupId,
      title,
      description,
      category,
      creator: req.userId,
      targetValue,
      currentValue: 0,
      unit,
      deadline,
      frequency,
      startDate: new Date(),
      members: [
        {
          userId: req.userId,
          targetValue,
          currentValue: 0,
          progress: 0,
        },
        ...initialMembers,
      ],
    });

    await goal.save();

    // Add goal to group
    if (groupId) {
      await Group.findByIdAndUpdate(groupId, {
        $push: { goals: goal._id },
      });

      // Notify members
      initialMembers.forEach(async (member) => {
        const notification = new Notification({
          recipient: member.userId,
          type: "system",
          title: `New group goal: ${title}`,
          message: `You've been added to a group goal. Target: ${targetValue} ${unit}`,
          relatedGroupId: groupId,
        });
        await notification.save();
      });
    }

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update progress
router.put("/:goalId/progress", authMiddleware, async (req, res) => {
  try {
    const { progressAmount } = req.body;

    const goal = await Goal.findById(req.params.goalId);

    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }

    // Find member record
    const memberIndex = goal.members.findIndex(
      (m) => m.userId.toString() === req.userId
    );

    if (memberIndex === -1) {
      return res.status(403).json({ message: "Not a member of this goal" });
    }

    // Update progress
    goal.members[memberIndex].currentValue =
      Math.min(goal.members[memberIndex].currentValue + progressAmount, goal.targetValue);
    goal.members[memberIndex].progress =
      (goal.members[memberIndex].currentValue / goal.targetValue) * 100;

    // Check for nudge opportunity
    const nudge = goalNudgeAlgorithm(goal, goal.members[memberIndex].currentValue);

    await goal.save();

    res.json({
      goal,
      nudge,
      message: "Progress updated",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get nudge for goal
router.get("/:goalId/nudge", authMiddleware, async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.goalId);

    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }

    const member = goal.members.find(
      (m) => m.userId.toString() === req.userId
    );

    if (!member) {
      return res.status(403).json({ message: "Not a member of this goal" });
    }

    const nudge = goalNudgeAlgorithm(goal, member.currentValue);

    if (nudge) {
      // Save nudge
      goal.aiNudges.push({
        message: nudge.message,
        sentAt: new Date(),
        userId: req.userId,
      });
      await goal.save();
    }

    res.json(nudge);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get group goals
router.get("/group/:groupId", authMiddleware, async (req, res) => {
  try {
    const goals = await Goal.find({ groupId: req.params.groupId })
      .populate("creator", "username fullName avatar")
      .populate("members.userId", "username fullName avatar");

    res.json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
