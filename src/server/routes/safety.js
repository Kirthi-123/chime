const express = require("express");
const Report = require("../models/Report");
const User = require("../models/User");
const Notification = require("../models/Notification");
const { authMiddleware } = require("../middleware/auth");

const router = express.Router();

// Create report
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      reportedUserId,
      reportedMessageId,
      reportedGroupId,
      reason,
      description,
    } = req.body;

    if (!reason) {
      return res.status(400).json({ message: "Reason is required" });
    }

    const report = new Report({
      reporter: req.userId,
      reportedUser: reportedUserId,
      reportedMessage: reportedMessageId,
      reportedGroup: reportedGroupId,
      reason,
      description,
    });

    await report.save();

    res.status(201).json({
      message: "Report submitted successfully",
      report,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get reports (admin only)
router.get("/", async (req, res) => {
  try {
    const reports = await Report.find()
      .populate("reporter", "username email")
      .populate("reportedUser", "username email")
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Review report
router.put("/:reportId/review", authMiddleware, async (req, res) => {
  try {
    const { action, actionDetails } = req.body;

    const report = await Report.findByIdAndUpdate(
      req.params.reportId,
      {
        status: "resolved",
        reviewedBy: req.userId,
        action,
        actionDetails,
      },
      { new: true }
    );

    // If action is to suspend user
    if (action === "suspended" && report.reportedUser) {
      await User.findByIdAndUpdate(report.reportedUser, {
        accountStatus: "suspended",
      });
    }

    // If action is to ban user
    if (action === "banned" && report.reportedUser) {
      await User.findByIdAndUpdate(report.reportedUser, {
        accountStatus: "deleted",
      });
    }

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Block user
router.post("/block", authMiddleware, async (req, res) => {
  try {
    const { blockedUserId } = req.body;

    await User.findByIdAndUpdate(req.userId, {
      $addToSet: { blockedUsers: blockedUserId },
    });

    res.json({ message: "User blocked" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get blocked users
router.get("/blocked", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate(
      "blockedUsers",
      "username avatar fullName"
    );

    res.json(user.blockedUsers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
