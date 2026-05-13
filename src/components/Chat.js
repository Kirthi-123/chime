import React, { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import axios from "axios";
import { Send, Phone, Video, AlertCircle } from "lucide-react";
import "./Chat.css";

const Chat = ({ groupId, currentUser, groupType = "friends" }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);
  const [inCall, setInCall] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
  const token = localStorage.getItem("token");

  // Initialize Socket.IO
  useEffect(() => {
    const newSocket = io(process.env.REACT_APP_SOCKET_URL || "http://localhost:5000", {
      auth: {
        token,
      },
    });

    newSocket.on("connect", () => {
      console.log("Connected to server");
      newSocket.emit("user_online", currentUser?.id);
    });

    newSocket.on("receive_message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    newSocket.on("user_typing", ({ userId, isTyping: typing }) => {
      if (typing) {
        setTypingUsers((prev) => [...new Set([...prev, userId])]);
      } else {
        setTypingUsers((prev) => prev.filter((id) => id !== userId));
      }
    });

    newSocket.on("user_status", ({ userId, status }) => {
      if (status === "online") {
        setOnlineUsers((prev) => [...new Set([...prev, userId])]);
      } else {
        setOnlineUsers((prev) => prev.filter((id) => id !== userId));
      }
    });

    newSocket.on("incoming_call", (data) => {
      handleIncomingCall(data);
    });

    newSocket.on("call_answered", () => {
      setInCall(true);
    });

    newSocket.on("call_ended", () => {
      setInCall(false);
    });

    newSocket.on("emergency_alert_received", (data) => {
      alert(`🚨 Emergency alert from ${data.userId}: ${data.message}`);
      console.log("Emergency location:", data.location);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [token, currentUser]);

  // Load messages
  useEffect(() => {
    loadMessages();
  }, [groupId]);

  const loadMessages = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        `${API_URL}/messages/group/${groupId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setMessages(response.data);
    } catch (error) {
      console.error("Error loading messages:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    try {
      const response = await axios.post(
        `${API_URL}/messages`,
        {
          groupId,
          content: inputMessage,
          messageType: "text",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const message = response.data.message;
      setMessages((prev) => [...prev, message]);

      // Emit through socket for real-time
      socket?.emit("send_message", {
        groupId,
        message,
      });

      setInputMessage("");
      setIsTyping(false);

      // Send typing indicator
      socket?.emit("typing", {
        groupId,
        userId: currentUser?.id,
        isTyping: false,
      });
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleTyping = (e) => {
    setInputMessage(e.target.value);

    // Send typing indicator
    if (!isTyping) {
      setIsTyping(true);
      socket?.emit("typing", {
        groupId,
        userId: currentUser?.id,
        isTyping: true,
      });
    }

    // Clear typing after 2 seconds of inactivity
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      socket?.emit("typing", {
        groupId,
        userId: currentUser?.id,
        isTyping: false,
      });
    }, 2000);
  };

  const handleInitiateCall = (type) => {
    socket?.emit("initiate_call", {
      recipientId: currentUser?.id,
      callType: type, // 'audio' or 'video'
    });
  };

  const handleIncomingCall = (data) => {
    if (window.confirm(`Incoming ${data.callType} call. Accept?`)) {
      socket?.emit("answer_call", { callerId: data.callerId });
      setInCall(true);
    } else {
      socket?.emit("reject_call", { callerId: data.callerId });
    }
  };

  const handleEmergency = async () => {
    const message = prompt("Enter emergency message:");
    if (!message) return;

    try {
      const location = await getLocation();

      socket?.emit("emergency_alert", {
        userId: currentUser?.id,
        location,
        message,
        emergencyContacts: currentUser?.emergencyContacts || [],
      });

      alert("🚨 Emergency alert sent to your inner circle!");
    } catch (error) {
      console.error("Error sending emergency alert:", error);
      alert("Could not get location. Emergency alert not sent.");
    }
  };

  const getLocation = () => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject("Geolocation not supported");
      }
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            timestamp: new Date(),
          });
        },
        reject
      );
    });
  };

  const markMessageAsRead = (messageId) => {
    socket?.emit("message_read", {
      messageId,
      userId: currentUser?.id,
      groupId,
    });
  };

  if (isLoading) {
    return <div className="chat-container loading">Loading messages...</div>;
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>Group Chat</h2>
        <div className="chat-controls">
          {!inCall && (
            <>
              <button
                className="call-btn audio"
                onClick={() => handleInitiateCall("audio")}
                title="Start audio call"
              >
                <Phone size={20} />
              </button>
              <button
                className="call-btn video"
                onClick={() => handleInitiateCall("video")}
                title="Start video call"
              >
                <Video size={20} />
              </button>
            </>
          )}
          <button
            className="emergency-btn"
            onClick={handleEmergency}
            title="Emergency - One tap to share location and alert inner circle"
          >
            <AlertCircle size={20} />
          </button>
          {inCall && <span className="in-call-badge">In Call</span>}
        </div>
      </div>

      <div className="messages-container">
        {messages.map((msg, index) => (
          <div
            key={msg._id || index}
            className={`message ${
              msg.sender._id === currentUser?.id ? "sent" : "received"
            }`}
            onClick={() => markMessageAsRead(msg._id)}
          >
            <div className="message-content">
              <strong>{msg.sender.fullName}</strong>
              <p>{msg.content}</p>
              {msg.contentModerationScore > 0.5 && (
                <span className="moderation-warning">
                  ⚠️ Flagged content
                </span>
              )}
              <span className="message-time">
                {new Date(msg.createdAt).toLocaleTimeString()}
              </span>
              <span className="read-status">
                {msg.readBy?.length > 0 && "✓✓"}
              </span>
            </div>
          </div>
        ))}

        {typingUsers.length > 0 && (
          <div className="typing-indicator">
            <strong>{typingUsers.join(", ")} is typing...</strong>
            <span className="dots">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="message-input-form">
        <input
          type="text"
          value={inputMessage}
          onChange={handleTyping}
          placeholder="Type a message..."
          className="message-input"
        />
        <button type="submit" className="send-btn">
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chat;
