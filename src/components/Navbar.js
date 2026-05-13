import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({
  onToggleSidebar,
  onToggleDarkMode,
  isDarkMode,
  notificationsCount,
  onNotificationsClick,
  onLogout,
}) => {
  const [isProfileDropdownVisible, setIsProfileDropdownVisible] =
    useState(false);
  const navigate = useNavigate();
  const user = {
    username: "John Doe",
    avatar: "https://i.pravatar.cc/150?img=8",
    email: "john.doe@example.com",
  };

  const handleProfileClick = () => {
    setIsProfileDropdownVisible(!isProfileDropdownVisible);
  };

  const handleLogout = () => {
    setIsProfileDropdownVisible(false);
    onLogout();
    navigate("/login");
  };

  return (
    <nav className={`navbar ${isDarkMode ? "navbar-dark" : ""}`}>
      <div className="navbar-left">
        <button className="toggle-sidebar-btn" onClick={onToggleSidebar}>
          <span className="menu-icon">☰</span>
        </button>
        <div className="navbar-logo">
          <h1>Chime</h1>
          <p>The Sound of Connection, Redefined.</p>
        </div>
      </div>

      <div className="navbar-right">
        <button
          className="navbar-btn theme-toggle"
          onClick={onToggleDarkMode}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? "🌙" : "☀️"}
        </button>

        <button
          className="navbar-btn notification-btn"
          onClick={onNotificationsClick}
          title="Notifications"
        >
          <span className="notification-icon">🔔</span>
          {notificationsCount > 0 && (
            <span className="notification-badge">{notificationsCount}</span>
          )}
        </button>

        <div className="profile-dropdown-container">
          <button
            className="navbar-btn profile-btn"
            onClick={handleProfileClick}
            title="User Profile"
          >
            <img src={user.avatar} alt="Profile" className="profile-avatar" />
          </button>

          {isProfileDropdownVisible && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-header">
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="dropdown-avatar"
                />
                <div className="dropdown-user-info">
                  <h4>{user.username}</h4>
                  <p>{user.email}</p>
                </div>
              </div>
              <div className="profile-dropdown-menu">
                <button className="dropdown-item">Profile Settings</button>
                <button className="dropdown-item">Privacy Settings</button>
                <button className="dropdown-item">Help Center</button>
                <button
                  className="dropdown-item logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
