const express = require("express");
const crypto = require("crypto");
const Group = require("../models/Group");
const User = require("../models/User");
const { authMiddleware } = require("../middleware/auth");
const { matchAlgorithm } = require("../ai/algorithms");

const router = express.Router();

// Create group
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      name,
      description,
      groupType,
      interests = [],
      verificationQuestions = [],
    } = req.body;

    const group = new Group({
      name,
      description,
      groupType,
      creator: req.userId,
      interests,
      verificationQuestions,
      members: [
        {
          userId: req.userId,
          role: "admin",
          verificationStatus: "verified",
        },
      ],
    });

    // Generate initial group code
    group.groupCode = {
      code: crypto.randomBytes(4).toString("hex").toUpperCase(),
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      usedBy: [],
    };

    await group.save();

    // Add group to creator's groups
    await User.findByIdAndUpdate(req.userId, {
      $addToSet: { groups: group._id },
    });

    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user's groups
router.get("/", authMiddleware, async (req, res) => {
  try {
    const groups = await Group.find({
      "members.userId": req.userId,
    }).populate("creator", "username avatar fullName");

    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get group details
router.get("/:groupId", authMiddleware, async (req, res) => {
  try {
    const group = await Group.findById(req.params.groupId)
      .populate("creator", "username avatar fullName")
      .populate("members.userId", "username avatar fullName");

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Join group with code
router.post("/:groupId/join", authMiddleware, async (req, res) => {
  try {
    const { code, verificationAnswers = [] } = req.body;
    const group = await Group.findById(req.params.groupId);

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Check if user is already a member
    const isMember = group.members.some(
      (m) => m.userId.toString() === req.userId
    );
    if (isMember) {
      return res.status(400).json({ message: "Already a member of this group" });
    }

    // Verify code
    if (!group.groupCode || group.groupCode.code !== code) {
      return res.status(400).json({ message: "Invalid group code" });
    }

    if (new Date() > group.groupCode.expiresAt) {
      return res.status(400).json({ message: "Group code has expired" });
    }

    let verificationStatus = "verified";

    // If verification questions exist, check answers
    if (group.verificationQuestions.length > 0) {
      verificationStatus = "pending";

      // Verify answers (simple check - in production, use more secure method)
      let correctAnswers = 0;
      verificationQuestions.forEach((answer, index) => {
        if (
          answer.toLowerCase() ===
          group.verificationQuestions[index].answer.toLowerCase()
        ) {
          correctAnswers++;
        }
      });

      if (
        correctAnswers >=
        Math.ceil(group.verificationQuestions.length * 0.7)
      ) {
        verificationStatus = "verified";
      }
    }

    // Add member to group
    group.members.push({
      userId: req.userId,
      role: "member",
      verificationStatus,
    });

    // Track code usage
    group.groupCode.usedBy.push(req.userId);

    await group.save();

    // Add group to user's groups
    await User.findByIdAndUpdate(req.userId, {
      $addToSet: { groups: group._id },
    });

    res.json({ message: "Joined group successfully", group });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get AI-based friend recommendations for group
router.get("/:groupId/recommendations", authMiddleware, async (req, res) => {
  try {
    const group = await Group.findById(req.params.groupId);
    const currentUser = await User.findById(req.userId);

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Get all users except current user and existing members
    const existingMemberIds = group.members.map((m) => m.userId.toString());
    const candidateUsers = await User.find({
      _id: { $nin: [req.userId, ...existingMemberIds] },
    });

    // Use matching algorithm
    const recommendations = matchAlgorithm(
      currentUser,
      candidateUsers,
      group.groupType
    );

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update group settings
router.put("/:groupId/settings", authMiddleware, async (req, res) => {
  try {
    const group = await Group.findById(req.params.groupId);

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Check if user is admin
    const adminMember = group.members.find(
      (m) =>
        m.userId.toString() === req.userId && m.role === "admin"
    );
    if (!adminMember) {
      return res.status(403).json({ message: "Only admins can change settings" });
    }

    const { settings } = req.body;
    group.settings = { ...group.settings, ...settings };

    await group.save();

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Leave group
router.post("/:groupId/leave", authMiddleware, async (req, res) => {
  try {
    const group = await Group.findByIdAndUpdate(
      req.params.groupId,
      {
        $pull: {
          members: {
            userId: req.userId,
          },
        },
      },
      { new: true }
    );

    // Remove group from user's groups
    await User.findByIdAndUpdate(req.userId, {
      $pull: { groups: req.params.groupId },
    });

    res.json({ message: "Left group successfully", group });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
