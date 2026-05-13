// gnnMockDatabase.js
// GNN-based social network dataset for user grouping and recommendation

// Node Types
const NODE_TYPES = {
  USER: "user",
  GROUP: "group",
};

// Edge Types for GNN relationships
const EDGE_TYPES = {
  FRIENDSHIP: "friendship",
  GROUP_MEMBERSHIP: "group_membership",
  USER_INTERACTION: "user_interaction",
  INTEREST_SIMILARITY: "interest_similarity",
  ACTIVITY_CORRELATION: "activity_correlation",
};

// Generate avatar helper
const generateAvatar = (id) => `/api/placeholder/40/40?text=${id}`;

// User Nodes with enhanced features for GNN
export const userNodes = [
  {
    id: "user_1",
    type: NODE_TYPES.USER,
    username: "john_doe",
    fullName: "John Doe",
    avatar: generateAvatar("JD"),
    status: "online",
    lastSeen: new Date(),
    bio: "Software developer and tech enthusiast",
    // GNN Features
    features: {
      age: 28,
      interests: ["technology", "programming", "gaming", "books"],
      activityLevel: 0.8,
      socialScore: 0.7,
      location: "San Francisco",
      joinedDate: new Date("2023-01-15"),
      messageFrequency: 45, // messages per day
      groupEngagement: 0.6,
    },
  },
  {
    id: "user_2",
    type: NODE_TYPES.USER,
    username: "emma_wilson",
    fullName: "Emma Wilson",
    avatar: generateAvatar("EW"),
    status: "online",
    lastSeen: new Date(),
    bio: "Digital marketing specialist",
    features: {
      age: 26,
      interests: ["marketing", "design", "photography", "travel"],
      activityLevel: 0.9,
      socialScore: 0.8,
      location: "New York",
      joinedDate: new Date("2023-02-20"),
      messageFrequency: 60,
      groupEngagement: 0.8,
    },
  },
  {
    id: "user_3",
    type: NODE_TYPES.USER,
    username: "michael_smith",
    fullName: "Michael Smith",
    avatar: generateAvatar("MS"),
    status: "away",
    lastSeen: new Date(Date.now() - 15 * 60000),
    bio: "Photographer and travel blogger",
    features: {
      age: 31,
      interests: ["photography", "travel", "nature", "art"],
      activityLevel: 0.6,
      socialScore: 0.6,
      location: "Los Angeles",
      joinedDate: new Date("2022-11-10"),
      messageFrequency: 25,
      groupEngagement: 0.4,
    },
  },
  {
    id: "user_4",
    type: NODE_TYPES.USER,
    username: "sophia_jones",
    fullName: "Sophia Jones",
    avatar: generateAvatar("SJ"),
    status: "offline",
    lastSeen: new Date(Date.now() - 120 * 60000),
    bio: "UX/UI Designer",
    features: {
      age: 29,
      interests: ["design", "art", "technology", "books"],
      activityLevel: 0.7,
      socialScore: 0.7,
      location: "Seattle",
      joinedDate: new Date("2023-03-05"),
      messageFrequency: 35,
      groupEngagement: 0.7,
    },
  },
  {
    id: "user_5",
    type: NODE_TYPES.USER,
    username: "david_brown",
    fullName: "David Brown",
    avatar: generateAvatar("DB"),
    status: "online",
    lastSeen: new Date(),
    bio: "Music producer and audio engineer",
    features: {
      age: 33,
      interests: ["music", "technology", "gaming", "movies"],
      activityLevel: 0.5,
      socialScore: 0.5,
      location: "Nashville",
      joinedDate: new Date("2022-08-20"),
      messageFrequency: 20,
      groupEngagement: 0.3,
    },
  },
  {
    id: "user_6",
    type: NODE_TYPES.USER,
    username: "lisa_taylor",
    fullName: "Lisa Taylor",
    avatar: generateAvatar("LT"),
    status: "offline",
    lastSeen: new Date(Date.now() - 300 * 60000),
    bio: "Fitness instructor and wellness coach",
    features: {
      age: 27,
      interests: ["fitness", "health", "nutrition", "travel"],
      activityLevel: 0.8,
      socialScore: 0.6,
      location: "Austin",
      joinedDate: new Date("2023-01-30"),
      messageFrequency: 40,
      groupEngagement: 0.5,
    },
  },
];

// Group Nodes with enhanced features for GNN
export const groupNodes = [
  {
    id: "group_101",
    type: NODE_TYPES.GROUP,
    name: "Design Team",
    avatar: generateAvatar("DT"),
    lastActivity: new Date(Date.now() - 35 * 60000),
    description: "Collaboration space for UI/UX designers",
    // GNN Features
    features: {
      category: "professional",
      size: 3,
      activityLevel: 0.8,
      createdDate: new Date("2023-01-01"),
      messageVolume: 150, // messages per week
      engagementRate: 0.7,
      topics: ["design", "ui", "ux", "collaboration"],
    },
  },
  {
    id: "group_102",
    type: NODE_TYPES.GROUP,
    name: "Project Alpha",
    avatar: generateAvatar("PA"),
    lastActivity: new Date(Date.now() - 120 * 60000),
    description: "Team working on Project Alpha development",
    features: {
      category: "project",
      size: 3,
      activityLevel: 0.6,
      createdDate: new Date("2022-12-15"),
      messageVolume: 200,
      engagementRate: 0.8,
      topics: ["development", "project", "collaboration", "technology"],
    },
  },
  {
    id: "group_103",
    type: NODE_TYPES.GROUP,
    name: "Coffee Lovers",
    avatar: generateAvatar("CL"),
    lastActivity: new Date(Date.now() - 1440 * 60000),
    description: "For those who can't start their day without coffee",
    features: {
      category: "hobby",
      size: 3,
      activityLevel: 0.3,
      createdDate: new Date("2023-02-01"),
      messageVolume: 50,
      engagementRate: 0.4,
      topics: ["coffee", "lifestyle", "casual"],
    },
  },
  {
    id: "group_104",
    type: NODE_TYPES.GROUP,
    name: "Book Club",
    avatar: generateAvatar("BC"),
    lastActivity: new Date(Date.now() - 60 * 60000),
    description: "Monthly book discussions and recommendations",
    features: {
      category: "hobby",
      size: 4,
      activityLevel: 0.5,
      createdDate: new Date("2022-10-01"),
      messageVolume: 80,
      engagementRate: 0.6,
      topics: ["books", "literature", "discussion", "learning"],
    },
  },
  {
    id: "group_105",
    type: NODE_TYPES.GROUP,
    name: "Tech Innovators",
    avatar: generateAvatar("TI"),
    lastActivity: new Date(Date.now() - 180 * 60000),
    description: "Discussing latest technology trends and innovations",
    features: {
      category: "professional",
      size: 2,
      activityLevel: 0.7,
      createdDate: new Date("2023-03-15"),
      messageVolume: 120,
      engagementRate: 0.8,
      topics: ["technology", "innovation", "trends", "discussion"],
    },
  },
];

// All nodes combined for GNN processing
export const allNodes = [...userNodes, ...groupNodes];

// Edges representing relationships in the social network
export const edges = [
  // Friendship edges (bidirectional)
  {
    id: "edge_1",
    source: "user_1",
    target: "user_2",
    type: EDGE_TYPES.FRIENDSHIP,
    weight: 0.8,
    features: {
      strength: 0.8,
      duration: 120, // days
      interactionFrequency: 15, // interactions per week
      mutualFriends: 2,
      sharedInterests: ["technology", "books"],
    },
  },
  {
    id: "edge_2",
    source: "user_1",
    target: "user_4",
    type: EDGE_TYPES.FRIENDSHIP,
    weight: 0.7,
    features: {
      strength: 0.7,
      duration: 90,
      interactionFrequency: 10,
      mutualFriends: 1,
      sharedInterests: ["technology", "design"],
    },
  },
  {
    id: "edge_3",
    source: "user_2",
    target: "user_4",
    type: EDGE_TYPES.FRIENDSHIP,
    weight: 0.9,
    features: {
      strength: 0.9,
      duration: 80,
      interactionFrequency: 20,
      mutualFriends: 1,
      sharedInterests: ["design", "photography"],
    },
  },
  {
    id: "edge_4",
    source: "user_3",
    target: "user_5",
    type: EDGE_TYPES.FRIENDSHIP,
    weight: 0.6,
    features: {
      strength: 0.6,
      duration: 200,
      interactionFrequency: 8,
      mutualFriends: 0,
      sharedInterests: ["art", "movies"],
    },
  },
  {
    id: "edge_5",
    source: "user_5",
    target: "user_6",
    type: EDGE_TYPES.FRIENDSHIP,
    weight: 0.5,
    features: {
      strength: 0.5,
      duration: 60,
      interactionFrequency: 5,
      mutualFriends: 0,
      sharedInterests: ["music", "travel"],
    },
  },

  // Group membership edges
  {
    id: "edge_6",
    source: "user_1",
    target: "group_101",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.7,
    features: {
      role: "member",
      joinDate: new Date("2023-01-15"),
      participationLevel: 0.7,
      contributionScore: 0.6,
    },
  },
  {
    id: "edge_7",
    source: "user_2",
    target: "group_101",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.8,
    features: {
      role: "admin",
      joinDate: new Date("2023-01-01"),
      participationLevel: 0.9,
      contributionScore: 0.8,
    },
  },
  {
    id: "edge_8",
    source: "user_4",
    target: "group_101",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.8,
    features: {
      role: "member",
      joinDate: new Date("2023-03-05"),
      participationLevel: 0.8,
      contributionScore: 0.7,
    },
  },
  {
    id: "edge_9",
    source: "user_1",
    target: "group_102",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.6,
    features: {
      role: "member",
      joinDate: new Date("2022-12-20"),
      participationLevel: 0.6,
      contributionScore: 0.5,
    },
  },
  {
    id: "edge_10",
    source: "user_3",
    target: "group_102",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.4,
    features: {
      role: "member",
      joinDate: new Date("2023-01-10"),
      participationLevel: 0.4,
      contributionScore: 0.3,
    },
  },
  {
    id: "edge_11",
    source: "user_5",
    target: "group_102",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.3,
    features: {
      role: "member",
      joinDate: new Date("2023-02-01"),
      participationLevel: 0.3,
      contributionScore: 0.2,
    },
  },
  {
    id: "edge_12",
    source: "user_2",
    target: "group_103",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.5,
    features: {
      role: "member",
      joinDate: new Date("2023-02-05"),
      participationLevel: 0.5,
      contributionScore: 0.4,
    },
  },
  {
    id: "edge_13",
    source: "user_4",
    target: "group_103",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.4,
    features: {
      role: "member",
      joinDate: new Date("2023-03-10"),
      participationLevel: 0.4,
      contributionScore: 0.3,
    },
  },
  {
    id: "edge_14",
    source: "user_6",
    target: "group_103",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.3,
    features: {
      role: "member",
      joinDate: new Date("2023-02-15"),
      participationLevel: 0.3,
      contributionScore: 0.2,
    },
  },
  {
    id: "edge_15",
    source: "user_1",
    target: "group_104",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.6,
    features: {
      role: "member",
      joinDate: new Date("2022-10-15"),
      participationLevel: 0.6,
      contributionScore: 0.5,
    },
  },
  {
    id: "edge_16",
    source: "user_3",
    target: "group_104",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.5,
    features: {
      role: "member",
      joinDate: new Date("2022-11-01"),
      participationLevel: 0.5,
      contributionScore: 0.4,
    },
  },
  {
    id: "edge_17",
    source: "user_5",
    target: "group_104",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.3,
    features: {
      role: "member",
      joinDate: new Date("2023-01-01"),
      participationLevel: 0.3,
      contributionScore: 0.2,
    },
  },
  {
    id: "edge_18",
    source: "user_6",
    target: "group_104",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.4,
    features: {
      role: "member",
      joinDate: new Date("2023-02-01"),
      participationLevel: 0.4,
      contributionScore: 0.3,
    },
  },
  {
    id: "edge_19",
    source: "user_1",
    target: "group_105",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.8,
    features: {
      role: "admin",
      joinDate: new Date("2023-03-15"),
      participationLevel: 0.9,
      contributionScore: 0.8,
    },
  },
  {
    id: "edge_20",
    source: "user_5",
    target: "group_105",
    type: EDGE_TYPES.GROUP_MEMBERSHIP,
    weight: 0.7,
    features: {
      role: "member",
      joinDate: new Date("2023-03-20"),
      participationLevel: 0.7,
      contributionScore: 0.6,
    },
  },

  // Interest similarity edges (computed based on shared interests)
  {
    id: "edge_21",
    source: "user_1",
    target: "user_5",
    type: EDGE_TYPES.INTEREST_SIMILARITY,
    weight: 0.6,
    features: {
      sharedInterests: ["technology", "gaming"],
      similarityScore: 0.6,
      computedSimilarity: 0.6,
    },
  },
  {
    id: "edge_22",
    source: "user_2",
    target: "user_3",
    type: EDGE_TYPES.INTEREST_SIMILARITY,
    weight: 0.5,
    features: {
      sharedInterests: ["photography", "travel"],
      similarityScore: 0.5,
      computedSimilarity: 0.5,
    },
  },
  {
    id: "edge_23",
    source: "user_1",
    target: "user_4",
    type: EDGE_TYPES.INTEREST_SIMILARITY,
    weight: 0.75,
    features: {
      sharedInterests: ["technology", "books", "design"],
      similarityScore: 0.75,
      computedSimilarity: 0.75,
    },
  },
];

// GNN-specific utility functions
export const getNodeFeatureVector = (nodeId) => {
  const node = allNodes.find((n) => n.id === nodeId);
  if (!node) return null;

  if (node.type === NODE_TYPES.USER) {
    return {
      nodeType: [1, 0], // one-hot encoding for user
      age: node.features.age / 100, // normalized
      activityLevel: node.features.activityLevel,
      socialScore: node.features.socialScore,
      messageFrequency: node.features.messageFrequency / 100, // normalized
      groupEngagement: node.features.groupEngagement,
      interestVector: encodeInterests(node.features.interests),
    };
  } else {
    return {
      nodeType: [0, 1], // one-hot encoding for group
      size: node.features.size / 10, // normalized
      activityLevel: node.features.activityLevel,
      messageVolume: node.features.messageVolume / 500, // normalized
      engagementRate: node.features.engagementRate,
      categoryVector: encodeCategoryVector(node.features.category),
      topicVector: encodeTopics(node.features.topics),
    };
  }
};

export const getEdgeFeatureVector = (edgeId) => {
  const edge = edges.find((e) => e.id === edgeId);
  if (!edge) return null;

  return {
    edgeType: encodeEdgeType(edge.type),
    weight: edge.weight,
    ...edge.features,
  };
};

// Helper functions for feature encoding
const encodeInterests = (interests) => {
  const interestCategories = [
    "technology",
    "design",
    "art",
    "music",
    "books",
    "photography",
    "travel",
    "fitness",
    "gaming",
    "marketing",
  ];
  return interestCategories.map((category) =>
    interests.includes(category) ? 1 : 0
  );
};

const encodeTopics = (topics) => {
  const topicCategories = [
    "technology",
    "design",
    "art",
    "music",
    "books",
    "photography",
    "travel",
    "fitness",
    "gaming",
    "marketing",
    "professional",
    "casual",
    "learning",
  ];
  return topicCategories.map((category) => (topics.includes(category) ? 1 : 0));
};

const encodeCategoryVector = (category) => {
  const categories = ["professional", "hobby", "project"];
  return categories.map((cat) => (cat === category ? 1 : 0));
};

const encodeEdgeType = (edgeType) => {
  const types = [
    EDGE_TYPES.FRIENDSHIP,
    EDGE_TYPES.GROUP_MEMBERSHIP,
    EDGE_TYPES.INTEREST_SIMILARITY,
    EDGE_TYPES.USER_INTERACTION,
    EDGE_TYPES.ACTIVITY_CORRELATION,
  ];
  return types.map((type) => (type === edgeType ? 1 : 0));
};

// GNN Algorithm Helper Functions
export const getNeighbors = (nodeId, edgeType = null) => {
  return edges
    .filter((edge) => {
      const isConnected = edge.source === nodeId || edge.target === nodeId;
      const matchesType = !edgeType || edge.type === edgeType;
      return isConnected && matchesType;
    })
    .map((edge) => ({
      neighbor: edge.source === nodeId ? edge.target : edge.source,
      edge: edge,
    }));
};

export const getUserGroupMemberships = (userId) => {
  return edges
    .filter(
      (edge) =>
        edge.source === userId && edge.type === EDGE_TYPES.GROUP_MEMBERSHIP
    )
    .map((edge) => edge.target);
};

export const getGroupMembers = (groupId) => {
  return edges
    .filter(
      (edge) =>
        edge.target === groupId && edge.type === EDGE_TYPES.GROUP_MEMBERSHIP
    )
    .map((edge) => edge.source);
};

export const calculateNodeSimilarity = (nodeId1, nodeId2) => {
  const node1 = allNodes.find((n) => n.id === nodeId1);
  const node2 = allNodes.find((n) => n.id === nodeId2);

  if (!node1 || !node2 || node1.type !== node2.type) return 0;

  if (node1.type === NODE_TYPES.USER) {
    const sharedInterests = node1.features.interests.filter((interest) =>
      node2.features.interests.includes(interest)
    ).length;
    const totalInterests = new Set([
      ...node1.features.interests,
      ...node2.features.interests,
    ]).size;
    return sharedInterests / totalInterests;
  }

  return 0;
};

// Group Recommendation Algorithm
export const recommendGroupsForUser = (userId, topK = 3) => {
  const userNode = userNodes.find((u) => u.id === userId);
  if (!userNode) return [];

  const userGroups = getUserGroupMemberships(userId);
  const availableGroups = groupNodes.filter((g) => !userGroups.includes(g.id));

  const recommendations = availableGroups.map((group) => {
    let score = 0;

    // Interest-based scoring
    const interestOverlap = userNode.features.interests.filter((interest) =>
      group.features.topics.includes(interest)
    ).length;
    score += interestOverlap * 0.4;

    // Friend-based scoring (collaborative filtering)
    const userFriends = getNeighbors(userId, EDGE_TYPES.FRIENDSHIP).map(
      (n) => n.neighbor
    );
    const groupMembers = getGroupMembers(group.id);
    const friendsInGroup = userFriends.filter((friend) =>
      groupMembers.includes(friend)
    ).length;
    score += friendsInGroup * 0.3;

    // Activity level matching
    const activityDiff = Math.abs(
      userNode.features.activityLevel - group.features.activityLevel
    );
    score += (1 - activityDiff) * 0.2;

    // Group popularity
    score += (group.features.size / 10) * 0.1;

    return {
      groupId: group.id,
      group: group,
      score: score,
      reasons: {
        interestOverlap,
        friendsInGroup,
        activityMatch: 1 - activityDiff,
      },
    };
  });

  return recommendations.sort((a, b) => b.score - a.score).slice(0, topK);
};

// User Clustering Algorithm (simplified)
export const clusterUsers = () => {
  const clusters = [];
  const visited = new Set();

  userNodes.forEach((user) => {
    if (visited.has(user.id)) return;

    const cluster = [user.id];
    visited.add(user.id);

    // Find similar users based on interests and connections
    userNodes.forEach((otherUser) => {
      if (visited.has(otherUser.id)) return;

      const similarity = calculateNodeSimilarity(user.id, otherUser.id);
      const areConnected = getNeighbors(user.id, EDGE_TYPES.FRIENDSHIP).some(
        (n) => n.neighbor === otherUser.id
      );

      if (similarity > 0.3 || areConnected) {
        cluster.push(otherUser.id);
        visited.add(otherUser.id);
      }
    });

    clusters.push(cluster);
  });

  return clusters;
};

// Export all for GNN processing
export const gnnDataset = {
  nodes: allNodes,
  edges: edges,
  nodeTypes: NODE_TYPES,
  edgeTypes: EDGE_TYPES,
};

// Legacy compatibility functions
export const getFriends = (userId = "user_1") => {
  const friendIds = getNeighbors(userId, EDGE_TYPES.FRIENDSHIP).map(
    (n) => n.neighbor
  );
  return userNodes.filter((user) => friendIds.includes(user.id));
};

export const getGroups = (userId = "user_1") => {
  const groupIds = getUserGroupMemberships(userId);
  return groupNodes.filter((group) => groupIds.includes(group.id));
};

export const getUserNotifications = (userId = "user_1") => {
  // Generate notifications based on graph structure
  const notifications = [];
  const friends = getFriends(userId);
  const groups = getGroups(userId);

  friends.forEach((friend, index) => {
    notifications.push({
      id: 1000 + index,
      userId: friend.id,
      type: "message",
      content: `${friend.fullName} sent you a message`,
      timestamp: new Date(Date.now() - Math.random() * 240 * 60000),
      read: Math.random() > 0.5,
    });
  });

  groups.forEach((group, index) => {
    notifications.push({
      id: 2000 + index,
      userId: group.id,
      type: "group_activity",
      content: `New activity in ${group.name}`,
      timestamp: new Date(Date.now() - Math.random() * 480 * 60000),
      read: Math.random() > 0.3,
    });
  });

  return notifications.sort((a, b) => b.timestamp - a.timestamp);
};

export const formatTime = (timestamp) => {
  const now = new Date();
  const diff = Math.floor((now - timestamp) / 60000);

  if (diff < 1) return "Just now";
  if (diff < 60) return `${diff}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return `${Math.floor(diff / 1440)}d ago`;
};
