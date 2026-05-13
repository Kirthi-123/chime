import React from "react";

const MessageList = ({ messages }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        height: "300px",
        overflowY: "scroll",
      }}
    >
      {messages.map((msg, index) => (
        <p key={index} style={{ color: msg.fromSelf ? "blue" : "black" }}>
          {msg.text}
        </p>
      ))}
    </div>
  );
};

export default MessageList;
