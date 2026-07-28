import { useState, useEffect, useRef } from "react";
import Message from "./message";

const SUGGESTIONS = [
  {
    icon: "🧭",
    title: "Plan a trip",
    subtitle: "Suggest a 5-day itinerary to Tokyo for foodies"
  },
  {
    icon: "🍝",
    title: "Rome food guide",
    subtitle: "List must-try foods and trattorias in Rome"
  },
];

const RECENT_CHATS = [
  { id: 1, title: "🏖️ Bali Hidden Escapes", text: "What are the best hidden beaches in Bali?" },

];

function ChatBot({ theme, toggleTheme }) {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello 👋 I'm your Travel Assistant. How can I help you plan your next adventure?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const sendMessage = async (overrideText) => {
    const textToSend = typeof overrideText === "string" ? overrideText : input;
    if (!textToSend.trim()) return;

    // Reset input if sending from the input box
    if (typeof overrideText !== "string") {
      setInput("");
    }

    const userMessage = {
      sender: "user",
      text: textToSend
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5005/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: textToSend
        })
      });

      const data = await response.json();
      setMessages(prev => [
        ...prev,
        {
          sender: "bot",
          text: data.reply
        }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          sender: "bot",
          text: "Server not running. Please start your Python backend backend to receive AI answers."
        }
      ]);
    } finally {
      setIsLoading(false);
      // refocus input
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const handleNewChat = () => {
    setMessages([
      {
        sender: "bot",
        text: "Hello 👋 I'm your Travel Assistant. How can I help you plan your next adventure?"
      }
    ]);
    setInput("");
    setSidebarOpen(false);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={`chat-container-layout ${sidebarOpen ? "sidebar-mobile-open" : ""}`}>
      {/* Sidebar Panel */}
      <aside className="chat-sidebar">
        {/* Brand Header */}
        <div className="sidebar-brand">
          <div className="brand-logo">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
          </div>
          <div className="brand-name">
            <h2>Compass AI</h2>
            <span>Travel Guide</span>
          </div>
          {/* Close Sidebar for Mobile */}
          <button className="mobile-sidebar-close" onClick={() => setSidebarOpen(false)}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Action Button: New Chat */}
        <div className="sidebar-action">
          <button className="btn-new-chat" onClick={handleNewChat}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>New Itinerary</span>
          </button>
        </div>

        {/* Recent Chats / Guides */}
        <div className="sidebar-recent-list">
          <span className="recent-list-title">Explore Templates</span>
          <div className="recent-items-container">
            {RECENT_CHATS.map((chat) => (
              <button 
                key={chat.id} 
                className="recent-chat-item"
                onClick={() => sendMessage(chat.text)}
              >
                <div className="recent-chat-title">{chat.title}</div>
              </button>
            ))}
          </div>
        </div>

        {/* User Settings & Theme Toggler */}
        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="user-profile-avatar">G</div>
            <div className="user-profile-info">
              <div className="user-profile-name">Explorer</div>
              <div className="user-profile-status">Premium</div>
            </div>
          </div>
          <button className="btn-theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}>
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
        </div>
      </aside>

      {/* Main Chat Panel */}
      <main className="chat-main">
        {/* Top Header Bar */}
        <header className="chat-header">
          <div className="header-left">
            <button className="mobile-sidebar-toggle" onClick={() => setSidebarOpen(true)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
            <div className="header-status">
              <span className="assistant-badge">AI Assistant</span>
              <span className="status-dot"></span>
              <span className="status-text">Online</span>
            </div>
          </div>
          <div className="header-right">
            <button className="btn-clear-chat" onClick={handleNewChat} title="Reset Conversation">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
              </svg>
            </button>
          </div>
        </header>

        {/* Message Feed Area */}
        <section className="chat-feed-scroll">
          <div className="chat-feed-content">
            {messages.length === 1 && messages[0].sender === "bot" && (
              /* Welcome Screen when starting */
              <div className="chat-welcome-container">
                <div className="welcome-compass-icon">
                  <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                  </svg>
                </div>
                <h1 className="welcome-title">Where to next?</h1>
                <p className="welcome-subtitle">Ask questions, plan trips, and explore new places around the globe.</p>
                
                <div className="welcome-suggestions-grid">
                  {SUGGESTIONS.map((sug, idx) => (
                    <button 
                      key={idx} 
                      className="suggestion-card" 
                      onClick={() => sendMessage(sug.subtitle)}
                    >
                      <span className="suggestion-icon">{sug.icon}</span>
                      <div className="suggestion-info">
                        <span className="suggestion-title">{sug.title}</span>
                        <span className="suggestion-subtitle">{sug.subtitle}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Render Actual Message Bubbles */}
            {(messages.length > 1 || (messages.length === 1 && messages[0].sender === "bot" && messages[0].text !== "Hello 👋 I'm your Travel Assistant. How can I help you plan your next adventure?")) && (
              <div className="messages-list">
                {messages.map((msg, index) => (
                  <Message
                    key={index}
                    sender={msg.sender}
                    text={msg.text}
                  />
                ))}
              </div>
            )}

            {/* Bouncing Dots Loading Indicator */}
            {isLoading && (
              <div className="message-row bot-row loading-row">
                <div className="avatar-container">
                  <div className="bot-avatar">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                    </svg>
                  </div>
                </div>
                <div className="message-content">
                  <div className="message-sender-name">Compass Assistant</div>
                  <div className="message-bubble loading-bubble">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>
        </section>

        {/* Input Dock Area */}
        <footer className="chat-input-section">
          <div className="chat-input-wrapper">
            <div className="input-actions-left">
              <button className="input-action-btn" title="Add Attachment (Visual)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                </svg>
              </button>
              <button className="input-action-btn" title="Voice Input (Visual)">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                  <line x1="12" y1="19" x2="12" y2="23"></line>
                  <line x1="8" y1="23" x2="16" y2="23"></line>
                </svg>
              </button>
            </div>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Ask about destinations, flight planning, hidden guides..."
              rows="1"
              className="chat-input-textarea"
            />
            <div className="input-actions-right">
              <button 
                className={`input-send-btn ${input.trim() ? "has-content" : ""}`} 
                onClick={() => sendMessage()}
                disabled={!input.trim() || isLoading}
                title="Send Message"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </div>
          <div className="chat-disclaimer">
            <span>Compass AI can make mistakes. Verify travel details before booking.</span>
          </div>
        </footer>
      </main>

      {/* Backdrop overlay for mobile sidebar */}
      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)}></div>
      )}
    </div>
  );
}

export default ChatBot;