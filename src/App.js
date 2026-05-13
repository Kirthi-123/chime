import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Chat from "./components/Chat";
import NewsFeed from "./components/NewsFeed";
import MoodAI from "./components/MoodAI";
import TaskAutomation from "./components/TaskAutomation";
import ChatChallenges from "./components/ChatChallenges";
import LoginPage from "./components/LoginPage";
import GroupPage from "./components/GroupPage";
import FriendsList from "./components/FriendsList";
import NotificationPanel from "./components/NotificationPanel";
import { getFriends, getGroups, getUserNotifications } from "./mockDatabase";
import "./App.css";

function App() {
  const [activeView, setActiveView] = useState("dashboard"); // Default to dashboard
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [friends, setFriends] = useState([]);
  const [groups, setGroups] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentUser, setCurrentUser] = useState({
    id: 1,
    username: "current_user",
    fullName: "Current User",
    avatar: `/api/placeholder/40/40?text=CU`,
  });

  // Load initial data when user logs in
  useEffect(() => {
    if (isLoggedIn) {
      setFriends(getFriends(currentUser.id));
      setGroups(getGroups(currentUser.id));
      setNotifications(getUserNotifications(currentUser.id));
    }
  }, [isLoggedIn, currentUser.id]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    if (newDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  // Toggle sidebar
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Handle successful login
  const handleLoginSuccess = (userData) => {
    setIsLoggedIn(true);
    if (userData) {
      setCurrentUser({
        ...currentUser,
        ...userData,
      });
    }
  };

  // Handle logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveView("dashboard");
  };

  // Add a new friend
  const handleAddFriend = (friend) => {
    setFriends([...friends, friend]);
  };

  // Create a new group
  const handleCreateGroup = (group) => {
    setGroups([...groups, group]);
  };

  // Get unread notifications count
  const getUnreadNotificationsCount = () => {
    return notifications.filter((n) => !n.read).length;
  };

  // Handle notification click
  const handleNotificationsClick = () => {
    setActiveView("notifications");
  };

  // Dashboard component to show when logged in
  const Dashboard = () => {
    return (
      <div>
        <div className="welcome-section">
          <div className="welcome-text">
            <h2>Welcome back, Buddy!</h2>
            <p>Here's what's happening in your Chime network today.</p>
          </div>
          <div className="welcome-actions">
            <button
              className="btn btn-primary"
              onClick={() => setActiveView("chat")}
            >
              Start Chatting
            </button>
          </div>
        </div>

        <div className="dashboard-cards">
          <div
            className="dashboard-card"
            onClick={() => setActiveView("friends")}
          >
            <div className="dashboard-card-icon">👥</div>
            <h3>Friends</h3>
            <p>You have {friends.length} friends</p>
            <p>
              {friends.filter((f) => f.status === "online").length} friends
              online
            </p>
          </div>

          <div
            className="dashboard-card"
            onClick={() => setActiveView("group")}
          >
            <div className="dashboard-card-icon">👪</div>
            <h3>Groups</h3>
            <p>You're a member of {groups.length} groups</p>
            <p>Latest activity: {groups.length > 0 ? "Today" : "None"}</p>
          </div>

          <div
            className="dashboard-card"
            onClick={() => setActiveView("notifications")}
          >
            <div className="dashboard-card-icon">🔔</div>
            <h3>Notifications</h3>
            <p>You have {getUnreadNotificationsCount()} unread notifications</p>
            <p>Total: {notifications.length} notifications</p>
          </div>

          <div
            className="dashboard-card"
            onClick={() => setActiveView("moodAI")}
          >
            <div className="dashboard-card-icon">😊</div>
            <h3>Mood AI</h3>
            <p>Personalized experience based on your mood</p>
            <p>Try our new feature!</p>
          </div>
        </div>

        <div className="section-container">
          <h2 className="section-title">Quick Updates</h2>
          <p>The latest happenings from your network</p>

          {notifications.slice(0, 3).map((notification, index) => (
            <div key={index} className="notification-preview">
              <p>{notification.content}</p>
            </div>
          ))}

          <div style={{ marginTop: "15px" }}>
            <button
              className="btn btn-outline"
              onClick={() => setActiveView("notifications")}
            >
              View All Notifications
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Render active view based on the user's selection
  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return <Dashboard />;
      case "news":
        return <NewsFeed />;
      case "moodAI":
        return <MoodAI />;
      case "tasks":
        return <TaskAutomation />;
      case "challenges":
        return <ChatChallenges />;
      case "group":
        return <GroupPage onCreateGroup={handleCreateGroup} />;
      case "friends":
        return <FriendsList friends={friends} onAddFriend={handleAddFriend} />;
      case "notifications":
        return <NotificationPanel notifications={notifications} />;
      case "chat":
        return <Chat />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Router>
      <div className={`App ${isDarkMode ? "dark-mode" : ""}`}>
        {isLoggedIn && (
          <Navbar
            onToggleSidebar={toggleSidebar}
            onToggleDarkMode={toggleDarkMode}
            isDarkMode={isDarkMode}
            notificationsCount={getUnreadNotificationsCount()}
            onNotificationsClick={handleNotificationsClick}
            onLogout={handleLogout}
            onHome={() => setActiveView("dashboard")}
            user={currentUser}
          />
        )}

        <div className="app-body">
          {isLoggedIn && (
            <Sidebar
              setActiveView={setActiveView}
              friendsCount={friends.filter((f) => f.status === "online").length}
              groupsCount={groups.length}
              notificationsCount={getUnreadNotificationsCount()}
              collapsed={sidebarCollapsed}
            />
          )}

          <div className={`content-area ${sidebarCollapsed ? "expanded" : ""}`}>
            {!isLoggedIn && (
              <header className="app-header">
                <h1>Chime: AI-Powered Chat Application</h1>
                <p>The Sound of Connection, Redefined.</p>
              </header>
            )}

            <Routes>
              <Route
                path="/login"
                element={
                  isLoggedIn ? (
                    <Navigate to="/" />
                  ) : (
                    <LoginPage onLoginSuccess={handleLoginSuccess} />
                  )
                }
              />

              <Route
                path="/"
                element={
                  isLoggedIn ? (
                    <div className="view-container">{renderActiveView()}</div>
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />

              <Route
                path="*"
                element={<Navigate to={isLoggedIn ? "/" : "/login"} />}
              />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
