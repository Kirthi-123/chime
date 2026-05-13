import React, { useState } from "react";
import "./MessageInput.css"; // You can style the input field as per your design preference

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState("");

  // Handle changes to the input field
  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };

  // Handle form submission (sending message)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() !== "") {
      onSendMessage(message); // Call the parent component function to send message
      setMessage(""); // Clear the input field
    }
  };

  return (
    <form className="message-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="message-input"
        value={message}
        onChange={handleInputChange}
        placeholder="Type your message..."
        required
      />
      <button type="submit" className="send-btn">
        Send
      </button>
    </form>
  );
};

export default MessageInput;
