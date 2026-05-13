import React, { useState, useEffect } from "react";
import {
  Users,
  MessageCircle,
  Plus,
  Search,
  Star,
  TrendingUp,
} from "lucide-react";
import "./GroupPage.css";

// Mock Database (simplified from your files)
const userNodes = [
  {
    id: "user_1",
    username: "john_doe",
    fullName: "John Doe",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    status: "online",
    features: {
      interests: ["technology", "programming", "gaming", "books"],
      activityLevel: 0.8,
      socialScore: 0.7,
    },
  },
  {
    id: "user_2",
    username: "emma_wilson",
    fullName: "Emma Wilson",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b550?w=40&h=40&fit=crop&crop=face",
    status: "online",
    features: {
      interests: ["design", "photography", "travel", "art"],
      activityLevel: 0.9,
      socialScore: 0.8,
    },
  },
  {
    id: "user_3",
    username: "michael_smith",
    fullName: "Michael Smith",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    status: "away",
    features: {
      interests: ["photography", "travel", "nature", "art"],
      activityLevel: 0.6,
      socialScore: 0.6,
    },
  },
];

const groupNodes = [
  {
    id: "group_101",
    name: "Design Team",
    description: "UI/UX designers collaboration space",
    avatar:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?w=40&h=40&fit=crop",
    members: ["user_1", "user_2"],
    lastActivity: new Date(Date.now() - 35 * 60000),
    features: {
      topics: ["design", "ui", "ux"],
      size: 2,
      activityLevel: 0.8,
      engagementRate: 0.7,
    },
  },
  {
    id: "group_102",
    name: "Tech Innovators",
    description: "Latest technology trends discussion",
    avatar:
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=40&h=40&fit=crop",
    members: ["user_1", "user_3"],
    lastActivity: new Date(Date.now() - 120 * 60000),
    features: {
      topics: ["technology", "innovation", "programming"],
      size: 2,
      activityLevel: 0.7,
      engagementRate: 0.8,
    },
  },
  {
    id: "group_103",
    name: "Photography Hub",
    description: "Share and discuss photography",
    avatar:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=40&h=40&fit=crop",
    members: ["user_2", "user_3"],
    lastActivity: new Date(Date.now() - 60 * 60000),
    features: {
      topics: ["photography", "art", "nature"],
      size: 2,
      activityLevel: 0.6,
      engagementRate: 0.6,
    },
  },
];

// Simple GNN-based recommendation
const recommendGroups = (userId) => {
  const user = userNodes.find((u) => u.id === userId);
  const userGroups = groupNodes.filter((g) => g.members.includes(userId));
  const availableGroups = groupNodes.filter((g) => !g.members.includes(userId));

  return availableGroups
    .map((group) => {
      let score = 0;

      // Interest overlap scoring
      const interestOverlap = user.features.interests.filter((interest) =>
        group.features.topics.includes(interest)
      ).length;
      score += interestOverlap * 0.6;

      // Activity level matching
      const activityMatch =
        1 -
        Math.abs(user.features.activityLevel - group.features.activityLevel);
      score += activityMatch * 0.4;

      return {
        ...group,
        score: score,
        matchReasons: {
          interests: interestOverlap,
          activityMatch: Math.round(activityMatch * 100),
        },
      };
    })
    .sort((a, b) => b.score - a.score);
};

const formatTime = (timestamp) => {
  const diff = Math.floor((new Date() - timestamp) / 60000);
  if (diff < 1) return "now";
  if (diff < 60) return `${diff}m`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h`;
  return `${Math.floor(diff / 1440)}d`;
};

const SocialGroupsApp = () => {
  const [currentUser] = useState("user_1");
  const [activeTab, setActiveTab] = useState("my-groups");
  const [myGroups, setMyGroups] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Load user's groups
    const userGroups = groupNodes.filter((g) =>
      g.members.includes(currentUser)
    );
    setMyGroups(userGroups);
    setSelectedGroup(userGroups[0] || null);

    // Generate recommendations
    const recs = recommendGroups(currentUser);
    setRecommendations(recs);
  }, [currentUser]);

  const joinGroup = (groupId) => {
    const group = recommendations.find((g) => g.id === groupId);
    if (group && !myGroups.find((g) => g.id === groupId)) {
      const updatedGroup = {
        ...group,
        members: [...group.members, currentUser],
      };
      setMyGroups([...myGroups, updatedGroup]);
      setRecommendations(recommendations.filter((g) => g.id !== groupId));
    }
  };

  const filteredGroups = myGroups.filter((g) =>
    g.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="groups-app-container">
      {/* Sidebar */}
      <div className="groups-sidebar">
        {/* Header */}
        <div className="groups-header">
          <h1 className="groups-title">
            <Users />
            Groups
          </h1>

          {/* Tabs */}
          <div className="groups-tabs">
            <button
              onClick={() => setActiveTab("my-groups")}
              className={`groups-tab ${
                activeTab === "my-groups" ? "active" : ""
              }`}
            >
              My Groups
            </button>
            <button
              onClick={() => setActiveTab("discover")}
              className={`groups-tab ${
                activeTab === "discover" ? "active" : ""
              }`}
            >
              Discover
            </button>
          </div>
        </div>

        {/* Search */}
        {activeTab === "my-groups" && (
          <div className="groups-search">
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search groups..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="groups-list">
          {activeTab === "my-groups" ? (
            <div className="groups-list-content">
              {filteredGroups.length > 0 ? (
                filteredGroups.map((group) => (
                  <div
                    key={group.id}
                    onClick={() => setSelectedGroup(group)}
                    className={`group-item ${
                      selectedGroup?.id === group.id ? "selected" : ""
                    }`}
                  >
                    <div className="group-item-content">
                      <img
                        src={group.avatar}
                        alt={group.name}
                        className="group-avatar"
                      />
                      <div className="group-info">
                        <h3 className="group-name">{group.name}</h3>
                        <p className="group-activity">
                          {formatTime(group.lastActivity)} ago
                        </p>
                      </div>
                      <div className="group-meta">
                        <Users />
                        <span>
                          {group.features?.size || group.members.length}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <Users />
                  <p>No groups found</p>
                </div>
              )}
            </div>
          ) : (
            <div className="groups-list-content">
              <div className="recommendations-header">
                <Star />
                <h3 className="recommendations-title">AI Recommendations</h3>
              </div>

              {recommendations.map((group) => (
                <div key={group.id} className="recommendation-card">
                  <div className="recommendation-content">
                    <img
                      src={group.avatar}
                      alt={group.name}
                      className="recommendation-avatar"
                    />
                    <div className="recommendation-info">
                      <h4 className="recommendation-name">{group.name}</h4>
                      <p className="recommendation-description">
                        {group.description}
                      </p>

                      <div className="recommendation-badges">
                        <div className="match-score">
                          {Math.round(group.score * 100)}% match
                        </div>
                        {group.matchReasons.interests > 0 && (
                          <div className="shared-interests">
                            {group.matchReasons.interests} shared interests
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => joinGroup(group.id)}
                        className="join-button"
                      >
                        Join Group
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {selectedGroup ? (
          <>
            {/* Group Header */}
            <div className="group-header">
              <div className="group-header-content">
                <img
                  src={selectedGroup.avatar}
                  alt={selectedGroup.name}
                  className="group-header-avatar"
                />
                <div className="group-header-info">
                  <h1 className="group-header-title">{selectedGroup.name}</h1>
                  <p className="group-header-description">
                    {selectedGroup.description}
                  </p>

                  <div className="group-stats">
                    <div className="group-stat">
                      <Users />
                      <span>{selectedGroup.members.length} members</span>
                    </div>
                    <div className="group-stat">
                      <TrendingUp />
                      <span>
                        {Math.round(
                          (selectedGroup.features?.engagementRate || 0) * 100
                        )}
                        % engagement
                      </span>
                    </div>
                    <div className="group-stat">
                      <MessageCircle />
                      <span>
                        Active {formatTime(selectedGroup.lastActivity)} ago
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="group-actions">
                <button className="action-button primary">
                  <MessageCircle />
                  Open Chat
                </button>
                <button className="action-button secondary">
                  Group Settings
                </button>
              </div>
            </div>

            {/* Group Content */}
            <div className="group-content">
              <div className="group-content-container">
                {/* Members Section */}
                <div className="content-card">
                  <h3 className="content-card-title">Members</h3>
                  <div className="members-grid">
                    {selectedGroup.members.map((memberId) => {
                      const member = userNodes.find((u) => u.id === memberId);
                      return member ? (
                        <div key={member.id} className="member-item">
                          <img
                            src={member.avatar}
                            alt={member.fullName}
                            className="member-avatar"
                          />
                          <div className="member-info">
                            <h4 className="member-name">{member.fullName}</h4>
                            <p className="member-username">
                              @{member.username}
                            </p>
                          </div>
                          <div className={`member-status ${member.status}`} />
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>

                {/* Topics Section */}
                <div className="content-card">
                  <h3 className="content-card-title">Group Topics</h3>
                  <div className="topics-container">
                    {selectedGroup.features?.topics?.map((topic) => (
                      <span key={topic} className="topic-tag">
                        #{topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="no-group-selected">
            <div className="no-group-content">
              <Users />
              <h3 className="no-group-title">No Group Selected</h3>
              <p className="no-group-description">
                Choose a group from the sidebar to view details
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialGroupsApp;
