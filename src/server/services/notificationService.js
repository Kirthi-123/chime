// Notification Service for handling notifications via different channels

const nodemailer = require("nodemailer");

class NotificationService {
  constructor() {
    // Initialize email transporter
    this.emailTransporter = nodemailer.createTransport({
      service: process.env.SMTP_HOST || "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  // Send push notification
  async sendPushNotification(userId, notification) {
    try {
      // Integration with Firebase Cloud Messaging
      // This is a placeholder for FCM integration
      console.log(`Push notification sent to ${userId}:`, notification);
      return { success: true, method: "push" };
    } catch (error) {
      console.error("Push notification error:", error);
      return { success: false, method: "push", error: error.message };
    }
  }

  // Send email notification
  async sendEmailNotification(email, subject, message) {
    try {
      await this.emailTransporter.sendMail({
        from: process.env.SMTP_USER,
        to: email,
        subject: `Chime: ${subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2>Chime Notification</h2>
            <p>${message}</p>
            <hr />
            <p><small>You received this notification because you're part of Chime.</small></p>
          </div>
        `,
      });
      console.log(`Email sent to ${email}`);
      return { success: true, method: "email" };
    } catch (error) {
      console.error("Email notification error:", error);
      return { success: false, method: "email", error: error.message };
    }
  }

  // Send SMS notification (placeholder for Twilio)
  async sendSmsNotification(phoneNumber, message) {
    try {
      // Integration with Twilio SMS
      // This is a placeholder
      console.log(`SMS sent to ${phoneNumber}: ${message}`);
      return { success: true, method: "sms" };
    } catch (error) {
      console.error("SMS notification error:", error);
      return { success: false, method: "sms", error: error.message };
    }
  }

  // Send in-app notification
  async sendInAppNotification(notification, socket) {
    try {
      if (socket) {
        socket.emit("notification", notification);
        return { success: true, method: "in-app" };
      }
      return { success: false, method: "in-app", error: "Socket not available" };
    } catch (error) {
      console.error("In-app notification error:", error);
      return { success: false, method: "in-app", error: error.message };
    }
  }

  // Send notification through multiple channels
  async sendMultiChannelNotification(
    user,
    notification,
    preferredMethods = []
  ) {
    const results = [];

    if (preferredMethods.includes("email") && user.email) {
      results.push(
        await this.sendEmailNotification(user.email, notification.title, notification.message)
      );
    }

    if (preferredMethods.includes("push")) {
      results.push(await this.sendPushNotification(user._id, notification));
    }

    if (preferredMethods.includes("sms") && user.phone) {
      results.push(await this.sendSmsNotification(user.phone, notification.message));
    }

    return results;
  }
}

module.exports = new NotificationService();
