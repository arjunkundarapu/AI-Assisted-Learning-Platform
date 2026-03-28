import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { chatAPI } from '../services/api';
import './Chatbot.css';

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    
    // Add user message to chat
    setMessages((prev) => [...prev, { text: userMessage, isUser: true }]);
    setLoading(true);

    try {
      const response = await chatAPI.sendMessage(userMessage);
      const aiResponse = response.data.response;
      
      // Add AI response to chat
      setMessages((prev) => [...prev, { text: aiResponse, isUser: false }]);
    } catch (err) {
      let errorMessage = 'Failed to get response from AI';
      
      if (err.response?.status === 429) {
        errorMessage = '⚠️ Rate limit exceeded. Please wait a moment before sending another message.';
      } else if (err.response?.data?.response) {
        errorMessage = err.response.data.response;
      } else if (err.message) {
        errorMessage = 'Error: ' + err.message;
      }
      
      setMessages((prev) => [...prev, { text: errorMessage, isUser: false }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-title">🤖 AI Chatbot Assistant</h1>
          <button onClick={() => navigate('/dashboard')} className="back-btn">
            ← Back to Dashboard
          </button>
        </div>
      </nav>

      <div className="chatbot-content">
        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="welcome-message">
              <div className="welcome-icon">💬</div>
              <h2>Welcome to AI Chatbot!</h2>
              <p>Ask me anything about your courses or learning topics</p>
              <p className="rate-limit-hint">💡 Tip: Please wait a few seconds between messages to avoid rate limits</p>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={`message ${message.isUser ? 'user-message' : 'ai-message'}`}
              >
                <div className="message-avatar">
                  {message.isUser ? '👤' : '🤖'}
                </div>
                <div className="message-content">{message.text}</div>
              </div>
            ))
          )}
          
          {loading && (
            <div className="message ai-message">
              <div className="message-avatar">🤖</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSendMessage} className="chat-input-form">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message here..."
            className="chat-input"
            disabled={loading}
          />
          <button type="submit" className="send-button" disabled={loading || !inputMessage.trim()}>
            Send ➤
          </button>
        </form>
      </div>
    </div>
  );
}

export default Chatbot;
