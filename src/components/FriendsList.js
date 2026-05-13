import React, { useState, useEffect } from "react";
import { getFriends } from "../mockDatabase";
import "./FriendsList.css";

const FriendsList = ({ onAddFriend }) => {
  const [friends, setFriends] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newFriendName, setNewFriendName] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  // Load friends from the mock database
  useEffect(() => {
    const loadedFriends = getFriends();
    setFriends(loadedFriends);
  }, []);

  // Filter friends based on search and active tab
  const filteredFriends = friends.filter((friend) => {
    const matchesSearch = friend.fullName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    if (activeTab === "all") return matchesSearch;
    if (activeTab === "online")
      return matchesSearch && friend.status === "online";
    if (activeTab === "offline")
      return matchesSearch && friend.status === "offline";
    return matchesSearch;
  });

  // Add a new friend
  const handleAddFriend = (e) => {
    e.preventDefault();
    if (newFriendName.trim()) {
      const newFriend = {
        id: friends.length + 100, // Generate a unique ID
        username: newFriendName.toLowerCase().replace(/\s+/g, "_"),
        fullName: newFriendName,
        avatar: `/api/placeholder/40/40?text=${newFriendName
          .substring(0, 2)
          .toUpperCase()}`,
        status: "offline",
        lastSeen: new Date(),
        bio: "New friend",
      };

      setFriends([...friends, newFriend]);
      onAddFriend && onAddFriend(newFriend);
      setNewFriendName("");
    }
  };

  // Get status indicator class
  const getStatusClass = (status) => {
    switch (status) {
      case "online":
        return "status-indicator online";
      case "away":
        return "status-indicator away";
      default:
        return "status-indicator offline";
    }
  };

  return (
    <div className="friends-container">
      <div className="friends-header">
        <h2>Friends</h2>
        <div className="friends-tabs">
          <button
            className={activeTab === "all" ? "active" : ""}
            onClick={() => setActiveTab("all")}
          >
            All
          </button>
          <button
            className={activeTab === "online" ? "active" : ""}
            onClick={() => setActiveTab("online")}
          >
            Online
          </button>
          <button
            className={activeTab === "offline" ? "active" : ""}
            onClick={() => setActiveTab("offline")}
          >
            Offline
          </button>
        </div>
      </div>

      <div className="friends-search">
        <input
          type="text"
          placeholder="Search friends..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="friends-list">
        {filteredFriends.length > 0 ? (
          filteredFriends.map((friend) => (
            <div key={friend.id} className="friend-item">
              <div className="friend-avatar">
                <img src={friend.avatar} alt={friend.fullName} />
                <span className={getStatusClass(friend.status)}></span>
              </div>
              <div className="friend-info">
                <h3>{friend.fullName}</h3>
                <p>{friend.bio}</p>
              </div>
              <div className="friend-actions">
                <button className="chat-button">Chat</button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-friends">No friends found</div>
        )}
      </div>

      <div className="add-friend-form">
        <form onSubmit={handleAddFriend}>
          <input
            type="text"
            placeholder="Enter friend's name"
            value={newFriendName}
            onChange={(e) => setNewFriendName(e.target.value)}
          />
          <button type="submit">Add Friend</button>
        </form>
      </div>
    </div>
  );
};

export default FriendsList;
