import React, { useState, useEffect, useRef } from "react";
import "./MoodAI.css";

const MoodAI = () => {
  const [message, setMessage] = useState("");
  const [mood, setMood] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [isMoodAIEnabled, setIsMoodAIEnabled] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [history, setHistory] = useState([]);
  const textareaRef = useRef(null);

  // More comprehensive mood detection with additional keywords
  const detectMood = (text) => {
    if (!text) return;

    setIsAnalyzing(true);

    // Simulate AI processing delay
    setTimeout(() => {
      const textLower = text.toLowerCase();
      let detectedMood = "neutral";
      let moodSuggestions = [];

      // Stress detection
      if (
        textLower.match(
          /stress(ed|ful)?|overwhelm(ed|ing)|anxious|worried|tension|panic|pressure|burnout/
        )
      ) {
        detectedMood = "stressed";
        moodSuggestions = [
          "Try deep breathing exercises for 2 minutes",
          "Consider a short walk to clear your mind",
          "Write down what's causing your stress and prioritize tasks",
          "Listen to calming music or nature sounds",
        ];
      }
      // Happiness detection
      else if (
        textLower.match(
          /happ(y|iness)|joy(ful)?|excit(ed|ing)|great|awesome|amazing|love|delighted|content/
        )
      ) {
        detectedMood = "happy";
        moodSuggestions = [
          "Share your positive energy with someone today",
          "Take a moment to appreciate what made you happy",
          "Document this feeling in a gratitude journal",
          "Plan something fun to continue this positive momentum",
        ];
      }
      // Sadness detection
      else if (
        textLower.match(
          /sad(ness)?|down|depress(ed|ing)|upset|blue|gloomy|unhappy|miserable|heartbroken/
        )
      ) {
        detectedMood = "sad";
        moodSuggestions = [
          "It's completely okay to feel sad sometimes",
          "Consider reaching out to a friend for support",
          "Engage in a small activity you usually enjoy",
          "Practice self-compassion and be kind to yourself today",
        ];
      }
      // Anger detection
      else if (
        textLower.match(
          /anger|angry|furious|irritat(ed|ing)|frustrat(ed|ing)|mad|rage|annoyed|bitter|hostile/
        )
      ) {
        detectedMood = "angry";
        moodSuggestions = [
          "Take a moment to pause before responding to anything",
          "Try physical activity to release tension",
          "Write down your thoughts to process them constructively",
          "Practice counting to 10 while taking deep breaths",
        ];
      }
      // Crisis detection - high priority
      else if (
        textLower.match(
          /suicid(e|al)|die|death|harm|hurt myself|no reason to live|can't go on|end it all/
        )
      ) {
        detectedMood = "crisis";
        moodSuggestions = [
          "Please remember that you matter and people care about you",
          "Consider talking to a trusted friend or family member right now",
          "Contact a crisis helpline: 988 (US) or 91-9820466726 (India)",
          "Remember that difficult feelings are temporary and can improve with support",
        ];
      }
      // Tiredness detection
      else if (
        textLower.match(
          /tired|exhausted|fatigue|sleepy|drained|no energy|lethargic/
        )
      ) {
        detectedMood = "tired";
        moodSuggestions = [
          "Consider taking a short 20-minute power nap if possible",
          "Try stepping outside for fresh air to boost alertness",
          "Drink water as dehydration can increase feelings of fatigue",
          "Review your recent sleep patterns and prioritize rest tonight",
        ];
      }
      // Excitement detection
      else if (
        textLower.match(
          /excit(ed|ing)|thrilled|eager|looking forward|anticipat(e|ing)|can't wait/
        )
      ) {
        detectedMood = "excited";
        moodSuggestions = [
          "Channel this energy into planning or preparation",
          "Share your excitement with someone who would appreciate it",
          "Take a moment to savor this positive feeling",
          "Use this momentum to tackle something challenging",
        ];
      }
      // Confusion detection
      else if (
        textLower.match(
          /confus(ed|ing)|uncertain|unsure|don't understand|lost|puzzled|perplexed/
        )
      ) {
        detectedMood = "confused";
        moodSuggestions = [
          "Break down complex situations into smaller parts",
          "Try writing out what you know and what you're unsure about",
          "Consider asking for clarification from others",
          "Take a short break and return with fresh perspective",
        ];
      }
      // Default neutral mood
      else {
        detectedMood = "neutral";
        moodSuggestions = [
          "How are you planning to spend the rest of your day?",
          "Consider setting a small goal to accomplish today",
          "Take a moment to check in with yourself",
          "Remember to stay hydrated and take breaks as needed",
        ];
      }

      setMood(detectedMood);
      setSuggestions(moodSuggestions);
      setIsAnalyzing(false);

      // Add to history if there's a meaningful entry
      if (text.trim().length > 0) {
        const timestamp = new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        setHistory((prev) =>
          [
            ...prev,
            {
              text,
              mood: detectedMood,
              timestamp,
            },
          ].slice(-5)
        ); // Keep last 5 entries only
      }
    }, 800); // Simulate AI processing time
  };

  useEffect(() => {
    if (isMoodAIEnabled && message.trim().length > 1) {
      const timer = setTimeout(() => {
        detectMood(message);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [message, isMoodAIEnabled]);

  useEffect(() => {
    // Focus textarea when AI is enabled
    if (isMoodAIEnabled && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isMoodAIEnabled]);

  const handleToggleAI = () => {
    setIsMoodAIEnabled((prev) => !prev);
    // Reset states when turning off
    if (isMoodAIEnabled) {
      setMood(null);
      setSuggestions([]);
    }
  };

  const clearEntry = () => {
    setMessage("");
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const getMoodEmoji = (moodType) => {
    switch (moodType) {
      case "happy":
        return "😊";
      case "sad":
        return "😔";
      case "angry":
        return "😡";
      case "stressed":
        return "😰";
      case "crisis":
        return "🆘";
      case "tired":
        return "😴";
      case "confused":
        return "🤔";
      case "excited":
        return "🤩";
      case "neutral":
        return "🙂";
      default:
        return "⏳";
    }
  };

  return (
    <div className={`mood-ai-container ${isMoodAIEnabled ? "active" : ""}`}>
      <div className="mood-ai-header">
        <h2>MoodSense AI</h2>
        <button
          className={`toggle-button ${isMoodAIEnabled ? "enabled" : ""}`}
          onClick={handleToggleAI}
        >
          {isMoodAIEnabled ? "Disable AI Assistant" : "Enable AI Assistant"}
        </button>
      </div>

      {isMoodAIEnabled && (
        <div className="mood-ai-content">
          <div className="input-section">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me how you're feeling today..."
              className="mood-input"
              rows={4}
            />
            <div className="input-controls">
              <button onClick={clearEntry} className="clear-button">
                Clear
              </button>
              <div className="character-count">{message.length} characters</div>
            </div>
          </div>

          {isAnalyzing && (
            <div className="analyzing-indicator">
              <div className="analyzing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <p>Analyzing your mood...</p>
            </div>
          )}

          {mood && !isAnalyzing && (
            <div className={`mood-result ${mood}`}>
              <div className="mood-indicator">
                <div className="mood-emoji">{getMoodEmoji(mood)}</div>
                <h3>
                  I sense that you're feeling: <span>{mood}</span>
                </h3>
              </div>

              <div className="suggestions-section">
                <h4>Personalized suggestions:</h4>
                <ul className="suggestions-list">
                  {suggestions.map((suggestion, index) => (
                    <li key={index}>
                      <span className="suggestion-bullet">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {history.length > 0 && (
            <div className="mood-history">
              <h4>Recent mood tracking:</h4>
              <div className="history-entries">
                {history.map((entry, idx) => (
                  <div key={idx} className="history-entry">
                    <span className="history-time">{entry.timestamp}</span>
                    <span className={`history-mood ${entry.mood}`}>
                      {getMoodEmoji(entry.mood)}
                    </span>
                    <span className="history-text">
                      {entry.text.length > 30
                        ? entry.text.substring(0, 30) + "..."
                        : entry.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mood-ai-footer">
            <p>
              MoodSense AI analyzes text to detect emotions and provide
              supportive suggestions.
            </p>
            <p className="disclaimer">
              Note: This is not a substitute for professional mental health
              support.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodAI;
