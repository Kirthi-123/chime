// AI Algorithms for Chime - Content Moderation, Mood Detection, Recommendations

// Content Moderation using keyword analysis
const flaggedKeywords = {
  hateSpeech: [
    "hate",
    "kill",
    "attack",
    "discrimination",
    "racist",
    "sexist",
  ],
  spam: ["buy", "click", "link", "free", "winning", "lottery"],
  inappropriate: ["explicit", "adult", "nsfw"],
};

const contentModerationAlgorithm = (text) => {
  let score = 0;
  let flags = [];
  const lowerText = text.toLowerCase();

  // Check for flagged keywords
  Object.entries(flaggedKeywords).forEach(([category, keywords]) => {
    keywords.forEach((keyword) => {
      if (lowerText.includes(keyword)) {
        score += 0.3;
        flags.push(category);
      }
    });
  });

  // Check for excessive caps
  const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length;
  if (capsRatio > 0.5) {
    score += 0.2;
    flags.push("excessive_caps");
  }

  // Check for repeated characters
  if (/(.)\1{4,}/.test(text)) {
    score += 0.15;
    flags.push("repeated_chars");
  }

  return {
    contentScore: Math.min(score, 1),
    isFlagged: score > 0.5,
    flags: [...new Set(flags)],
  };
};

// Mood detection from messages
const moodDetectionAlgorithm = (text) => {
  const positiveWords = [
    "happy",
    "great",
    "awesome",
    "wonderful",
    "excited",
    "love",
    "good",
  ];
  const negativeWords = [
    "sad",
    "bad",
    "terrible",
    "awful",
    "angry",
    "frustrated",
    "hate",
  ];

  let positiveCount = 0;
  let negativeCount = 0;
  const lowerText = text.toLowerCase();

  positiveWords.forEach((word) => {
    positiveCount += (lowerText.match(new RegExp(word, "g")) || []).length;
  });

  negativeWords.forEach((word) => {
    negativeCount += (lowerText.match(new RegExp(word, "g")) || []).length;
  });

  const totalSentimentWords = positiveCount + negativeCount;

  if (totalSentimentWords === 0) {
    return { mood: "neutral", confidence: 0.5 };
  }

  const positiveRatio = positiveCount / totalSentimentWords;

  let mood;
  if (positiveRatio > 0.7) mood = "happy";
  else if (positiveRatio > 0.4) mood = "neutral";
  else mood = "sad";

  return {
    mood,
    confidence: Math.max(positiveRatio, 1 - positiveRatio),
    sentiment: {
      positive: positiveCount,
      negative: negativeCount,
    },
  };
};

// Conflict Detection in group conversations
const conflictDetectionAlgorithm = (messages) => {
  let conflictScore = 0;
  let conflictIndicators = [];

  messages.forEach((msg) => {
    const moderation = contentModerationAlgorithm(msg.content);
    const mood = moodDetectionAlgorithm(msg.content);

    // High moderation score indicates conflict
    if (moderation.contentScore > 0.4) {
      conflictScore += 0.3;
      conflictIndicators.push("aggressive_language");
    }

    // Negative mood indicates tension
    if (mood.mood === "sad") {
      conflictScore += 0.2;
      conflictIndicators.push("negative_sentiment");
    }

    // Multiple users with negative sentiment
    if (msg.content.includes("disagree") || msg.content.includes("wrong")) {
      conflictScore += 0.15;
      conflictIndicators.push("disagreement");
    }
  });

  const normalizedScore = Math.min(conflictScore / messages.length, 1);

  return {
    conflictScore: normalizedScore,
    hasConflict: normalizedScore > 0.4,
    indicators: [...new Set(conflictIndicators)],
    suggestions:
      normalizedScore > 0.4
        ? [
            "Consider taking a break before responding",
            "Let's focus on understanding each other's perspectives",
            "A cooling-off period might help",
          ]
        : [],
  };
};

// AI-based friend/group matching using interests and activity
const matchAlgorithm = (user, candidateUsers, groupType) => {
  const matches = candidateUsers.map((candidate) => {
    let score = 0;

    // Interest similarity
    const commonInterests = user.interests.filter((interest) =>
      candidate.interests.includes(interest)
    );
    score += (commonInterests.length / user.interests.length) * 0.4;

    // Activity level compatibility
    const activityDiff = Math.abs(
      user.activityLevel - candidate.activityLevel
    );
    score += (1 - activityDiff) * 0.2;

    // Group type compatibility
    if (groupType === "family" && candidate.relationship === "family") {
      score += 0.2;
    } else if (groupType === "friends" && candidate.relationship === "friends") {
      score += 0.25;
    } else if (groupType === "casual") {
      score += 0.15;
    }

    // Location proximity (if available)
    if (user.location && candidate.location) {
      score += 0.15;
    }

    return {
      userId: candidate.id,
      username: candidate.username,
      matchScore: Math.min(score, 1),
      commonInterests,
    };
  });

  return matches
    .sort((a, b) => b.matchScore - a.matchScore)
    .filter((match) => match.matchScore > 0.3)
    .slice(0, 5);
};

// AI Event suggestion based on calendar, dates, and group interests
const eventSuggestionAlgorithm = (group, currentDate) => {
  const suggestions = [];
  const festivals = [
    { date: "01-01", name: "New Year", type: "celebration" },
    { date: "02-14", name: "Valentine's Day", type: "celebration" },
    { date: "12-25", name: "Christmas", type: "celebration" },
    { date: "07-04", name: "Independence Day", type: "celebration" },
  ];

  const eventTypes = {
    family: ["dinner", "game_night", "movie_night", "outing"],
    friends: ["party", "dinner", "movie", "sports"],
    casual: ["meetup", "coffee", "study_session"],
  };

  // Check for upcoming festivals
  const todayMD = currentDate.toISOString().slice(5, 10);
  const upcomingFestival = festivals.find((f) => {
    const festivalDate = new Date(currentDate.getFullYear(), f.date.split("-")[0] - 1, f.date.split("-")[1]);
    return festivalDate > currentDate && festivalDate < new Date(currentDate.getTime() + 30 * 24 * 60 * 60 * 1000);
  });

  if (upcomingFestival) {
    suggestions.push({
      title: `${upcomingFestival.name} Celebration`,
      type: upcomingFestival.type,
      suggestedDate: new Date(upcomingFestival.date),
      reason: "upcoming_festival",
    });
  }

  // Suggest events based on group type
  const randomEvent = eventTypes[group.groupType][Math.floor(Math.random() * eventTypes[group.groupType].length)];
  suggestions.push({
    title: `Let's ${randomEvent}!`,
    type: randomEvent,
    suggestedDate: new Date(currentDate.getTime() + (Math.random() * 14 + 1) * 24 * 60 * 60 * 1000),
    reason: "random_suggestion",
  });

  return suggestions;
};

// Goal progress nudge algorithm
const goalNudgeAlgorithm = (goal, userProgress) => {
  const daysRemaining = Math.ceil(
    (goal.deadline - new Date()) / (1000 * 60 * 60 * 24)
  );
  const progressPercentage = (userProgress / goal.targetValue) * 100;
  const expectedProgress = ((new Date() - goal.startDate) / (goal.deadline - goal.startDate)) * 100;

  let nudge = null;

  if (progressPercentage < expectedProgress - 10) {
    nudge = {
      type: "behind_schedule",
      message: `You're a bit behind schedule. Let's catch up! 💪`,
      urgency: "medium",
    };
  } else if (progressPercentage >= 90) {
    nudge = {
      type: "almost_there",
      message: `You're so close! Just ${goal.targetValue - userProgress} ${goal.unit} to go! 🎯`,
      urgency: "low",
    };
  } else if (daysRemaining <= 3 && progressPercentage < 100) {
    nudge = {
      type: "deadline_approaching",
      message: `Your deadline is in ${daysRemaining} days. Push hard! ⏰`,
      urgency: "high",
    };
  } else if (progressPercentage === 0 && daysRemaining <= 7) {
    nudge = {
      type: "not_started",
      message: `Time to get started! You've got ${daysRemaining} days to complete this goal.`,
      urgency: "high",
    };
  }

  return nudge;
};

module.exports = {
  contentModerationAlgorithm,
  moodDetectionAlgorithm,
  conflictDetectionAlgorithm,
  matchAlgorithm,
  eventSuggestionAlgorithm,
  goalNudgeAlgorithm,
};
