import React from "react";
import "./ChatApplication.css";

function ChatApplication() {
  return (
    <div className="chat-application">
      <header className="chat-header">
        <h1>Welcome to Chime</h1>
        <p>Your AI-powered chat for friends and family.</p>
      </header>
      <div className="chat-body">
        <p>This is where your chat application content will go.</p>
        <ul>
          <li>Real-time Messaging</li>
          <li>Video and Voice Calls</li>
          <li>Notifications</li>
          <li>Groups and Events</li>
        </ul>
      </div>
      <footer className="chat-footer">
        <p>© 2025 Chime. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default ChatApplication;
