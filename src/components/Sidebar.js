import React, { useState } from "react";
import "./Sidebar.css";

function Sidebar({
  setActiveView,
  friendsCount = 0,
  groupsCount = 0,
  notificationsCount = 0,
}) {
  const [isVisible, setIsVisible] = useState(false);

  const toggleSidebar = () => {
    setIsVisible(!isVisible);
  };

  const handleNavigation = (view) => {
    setActiveView(view);
    toggleSidebar();
  };

  const getNotificationBadge = (count) => {
    return count > 0 ? (
      <span className="notification-badge">{count}</span>
    ) : null;
  };

  return (
    <div className="sidebar-wrapper">
      <button onClick={toggleSidebar} className="toggle-sidebar">
        {isVisible ? "❌" : "☰"}
      </button>
      <div className={`sidebar ${isVisible ? "sidebar-visible" : ""}`}>
        <h2>......Chime Menu</h2>

        <div className="sidebar-section">
          <h3>Communication</h3>
          <button
            onClick={() => handleNavigation("chat")}
            className="sidebar-button"
          >
            <span className="button-icon">💬</span>
            <span className="button-text">Chat</span>
          </button>
          <button
            onClick={() => handleNavigation("friends")}
            className="sidebar-button"
          >
            <span className="button-icon">👥</span>
            <span className="button-text">Friends</span>
            {getNotificationBadge(friendsCount)}
          </button>
          <button
            onClick={() => handleNavigation("group")}
            className="sidebar-button"
          >
            <span className="button-icon">👪</span>
            <span className="button-text">Groups</span>
            {getNotificationBadge(groupsCount)}
          </button>
        </div>

        <div className="sidebar-section">
          <h3>Features</h3>
          <button
            onClick={() => handleNavigation("news")}
            className="sidebar-button"
          >
            <span className="button-icon">📰</span>
            <span className="button-text">News Feed</span>
          </button>
          <button
            onClick={() => handleNavigation("moodAI")}
            className="sidebar-button"
          >
            <span className="button-icon">😊</span>
            <span className="button-text">Mood AI</span>
          </button>
          <button
            onClick={() => handleNavigation("tasks")}
            className="sidebar-button"
          >
            <span className="button-icon">✅</span>
            <span className="button-text">Task Automation</span>
          </button>
          <button
            onClick={() => handleNavigation("challenges")}
            className="sidebar-button"
          >
            <span className="button-icon">🏆</span>
            <span className="button-text">Chat Challenges</span>
          </button>
        </div>

        <div className="sidebar-section">
          <h3>Account</h3>
          <button
            onClick={() => handleNavigation("notifications")}
            className="sidebar-button"
          >
            <span className="button-icon">🔔</span>
            <span className="button-text">Notifications</span>
            {getNotificationBadge(notificationsCount)}
          </button>
          <button
            onClick={() => handleNavigation("reports")}
            className="sidebar-button"
          >
            <span className="button-icon">📊</span>
            <span className="button-text">Reports & Block</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
