import React, { useState, useEffect } from "react";
import {
  getUserNotifications,
  users,
  groups,
  formatTime,
} from "../mockDatabase";
import "./NotificationPanel.css";

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all");

  // Load notifications from the mock database
  useEffect(() => {
    const loadedNotifications = getUserNotifications();
    setNotifications(loadedNotifications);
  }, []);

  // Get user or group details for the notification
  const getEntityDetails = (userId) => {
    // Check if it's a user ID
    const user = users.find((u) => u.id === userId);
    if (user) return { name: user.fullName, avatar: user.avatar };

    // Check if it's a group ID
    const group = groups.find((g) => g.id === userId);
    if (group) return { name: group.name, avatar: group.avatar };

    // Default return if not found
    return { name: "Unknown", avatar: `/api/placeholder/40/40?text=?` };
  };

  // Filter notifications based on selected filter
  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "all") return true;
    if (filter === "unread") return !notification.read;
    if (filter === "read") return notification.read;
    return true;
  });

  // Mark a notification as read
  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  // Delete a notification
  const deleteNotification = (id) => {
    setNotifications(
      notifications.filter((notification) => notification.id !== id)
    );
  };

  // Get icon based on notification type
  const getNotificationIcon = (type) => {
    switch (type) {
      case "friend_request":
        return "👥";
      case "message":
        return "💬";
      case "group_invitation":
        return "👪";
      case "group_activity":
        return "📢";
      default:
        return "🔔";
    }
  };

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h2>Notifications</h2>
        <div className="notifications-actions">
          <button onClick={markAllAsRead} className="mark-all-read">
            Mark all as read
          </button>
        </div>
      </div>

      <div className="notifications-filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={filter === "unread" ? "active" : ""}
          onClick={() => setFilter("unread")}
        >
          Unread
        </button>
        <button
          className={filter === "read" ? "active" : ""}
          onClick={() => setFilter("read")}
        >
          Read
        </button>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => {
            const entity = getEntityDetails(notification.userId);

            return (
              <div
                key={notification.id}
                className={`notification-item ${
                  notification.read ? "read" : "unread"
                }`}
              >
                <div className="notification-icon">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="notification-avatar">
                  <img src={entity.avatar} alt={entity.name} />
                </div>
                <div className="notification-content">
                  <p>{notification.content}</p>
                  <span className="notification-time">
                    {formatTime(notification.timestamp)}
                  </span>
                </div>
                <div className="notification-actions">
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="mark-read-btn"
                    >
                      Mark as read
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notification.id)}
                    className="delete-notification-btn"
                  >
                    ×
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-notifications">
            <p>No notifications to display</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
