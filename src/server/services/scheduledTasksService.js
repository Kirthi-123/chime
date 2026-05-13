// Scheduled Tasks Service for automated notifications and reminders

const schedule = require("node-schedule");
const User = require("../models/User");
const Event = require("../models/Event");
const Goal = require("../models/Goal");
const Notification = require("../models/Notification");
const NotificationService = require("./notificationService");

class ScheduledTasksService {
  constructor() {
    this.jobs = [];
  }

  // Initialize all scheduled tasks
  initializeScheduledTasks() {
    console.log("🔧 Initializing scheduled tasks...");

    // Check for upcoming events every hour
    this.scheduleEventReminders();

    // Check for upcoming birthdays and anniversaries daily at 8 AM
    this.scheduleBirthdayReminders();

    // Send daily goal progress reminders
    this.scheduleGoalReminders();

    // Process scheduled notifications every minute
    this.processScheduledNotifications();

    console.log("✅ Scheduled tasks initialized");
  }

  // Schedule event reminders - 1 hour before event
  scheduleEventReminders() {
    const job = schedule.scheduleJob("0 * * * *", async () => {
      try {
        const oneHourFromNow = new Date(Date.now() + 60 * 60 * 1000);
        const twoHoursFromNow = new Date(Date.now() + 120 * 60 * 1000);

        const upcomingEvents = await Event.find({
          dateTime: { $gte: oneHourFromNow, $lte: twoHoursFromNow },
          status: "scheduled",
          reminderSent: false,
        }).populate("attendees.userId");

        for (const event of upcomingEvents) {
          // Notify all attendees
          for (const attendee of event.attendees) {
            if (attendee.status === "accepted") {
              const notification = new Notification({
                recipient: attendee.userId._id,
                type: "event",
                title: `Reminder: ${event.title}`,
                message: `${event.title} is happening in 1 hour!`,
                relatedEventId: event._id,
                priority: "high",
              });
              await notification.save();

              // Send push notification
              await NotificationService.sendPushNotification(
                attendee.userId._id,
                notification
              );
            }
          }

          // Mark reminder as sent
          event.reminderSent = true;
          await event.save();
        }
      } catch (error) {
        console.error("Error sending event reminders:", error);
      }
    });

    this.jobs.push(job);
  }

  // Schedule birthday and anniversary reminders - 8 AM daily
  scheduleBirthdayReminders() {
    const job = schedule.scheduleJob("0 8 * * *", async () => {
      try {
        const today = new Date();
        const todayMD = `${String(today.getMonth() + 1).padStart(2, "0")}-${String(
          today.getDate()
        ).padStart(2, "0")}`;

        // Find users with birthdays today
        const usersWithBirthday = await User.find({}).populate("friends");

        for (const user of usersWithBirthday) {
          if (!user.dateOfBirth) continue;

          const birthMD = `${String(user.dateOfBirth.getMonth() + 1).padStart(2, "0")}-${String(
            user.dateOfBirth.getDate()
          ).padStart(2, "0")}`;

          if (birthMD === todayMD) {
            // Notify all friends
            for (const friend of user.friends) {
              const notification = new Notification({
                recipient: friend._id,
                type: "birthday",
                title: `🎂 Birthday Reminder`,
                message: `Today is ${user.fullName}'s birthday! Send them a message.`,
                relatedUserId: user._id,
                priority: "normal",
              });
              await notification.save();
            }
          }
        }
      } catch (error) {
        console.error("Error sending birthday reminders:", error);
      }
    });

    this.jobs.push(job);
  }

  // Schedule goal progress reminders - Daily at 9 AM
  scheduleGoalReminders() {
    const job = schedule.scheduleJob("0 9 * * *", async () => {
      try {
        const goals = await Goal.find({
          status: "active",
          frequency: { $in: ["daily", "weekly"] },
        }).populate("members.userId");

        for (const goal of goals) {
          for (const member of goal.members) {
            if (member.currentValue < goal.targetValue) {
              const progress = (member.currentValue / goal.targetValue) * 100;
              const message = `You're ${progress.toFixed(0)}% towards your goal: ${goal.title}. Keep going! 💪`;

              const notification = new Notification({
                recipient: member.userId._id,
                type: "system",
                title: `Goal Progress: ${goal.title}`,
                message,
                relatedGroupId: goal.groupId,
                priority: "normal",
              });
              await notification.save();

              // Send push notification
              await NotificationService.sendPushNotification(
                member.userId._id,
                notification
              );
            }
          }
        }
      } catch (error) {
        console.error("Error sending goal reminders:", error);
      }
    });

    this.jobs.push(job);
  }

  // Process scheduled notifications - Every minute
  processScheduledNotifications() {
    const job = schedule.scheduleJob("* * * * *", async () => {
      try {
        const scheduledNotifications = await Notification.find({
          schedule: { $lte: new Date() },
          deliveryStatus: "pending",
        }).populate("recipient");

        for (const notification of scheduledNotifications) {
          // Send the notification
          const result = await NotificationService.sendPushNotification(
            notification.recipient._id,
            notification
          );

          // Update delivery status
          notification.deliveryStatus = result.success ? "sent" : "failed";
          await notification.save();
        }
      } catch (error) {
        console.error("Error processing scheduled notifications:", error);
      }
    });

    this.jobs.push(job);
  }

  // Stop all scheduled jobs
  stopAllJobs() {
    this.jobs.forEach((job) => {
      job.cancel();
    });
    console.log("✅ All scheduled jobs stopped");
  }
}

module.exports = new ScheduledTasksService();
