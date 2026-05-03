import React, { useState, useRef, useEffect, useMemo } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MessageSquare, X, Send, Sparkles, Trash2, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import cloudLogger from '../utils/cloudLogger';
import './AIAssistant.css';

/**
 * AIAssistant Component
 * Integrates Google Gemini AI to provide an interactive, context-aware election guide.
 * Features:
 * - Contextual chat history (Gemini Chat Session)
 * - Markdown rendering for structured responses
 * - Quick-action suggestions for common queries
 * - Persistent scrolling and loading states
 */
function AIAssistant() {
  /* --- State Management --- */
  const [isOpen, setIsOpen] = useState(false);
  // Use environment variable for the API key for security
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  // History formatted for Gemini API (role: 'user' | 'model', parts: [{ text: '...' }])
  const [messages, setMessages] = useState([
    { 
      role: 'model', 
      parts: [{ text: "Hi there! I'm your **Election Assistant** powered by Google Gemini. Ask me anything about the Indian voting process, eligibility, or how elections work!" }] 
    }
  ]);
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  /* --- Refs --- */
  const messagesEndRef = useRef(null);

  /* --- Suggested Questions --- */
  const suggestions = [
    "Who is eligible to vote?",
    "How to check name in voter list?",
    "What is an EVM?",
    "What is Model Code of Conduct?"
  ];

  /* --- Helper Functions --- */
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  /* --- Effects --- */
  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isLoading, isOpen]);

  /* --- Handlers --- */
  /**
   * Sends user message to Gemini AI using a Chat Session for context
   */
  const handleSend = async (overrideText = null) => {
    const textToSend = overrideText || input.trim();
    if (!textToSend || isLoading) return;
    
    if (!overrideText) setInput('');
    
    // Add user message to state
    const userMsg = { role: 'user', parts: [{ text: textToSend }] };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    // Google Cloud Logging
    cloudLogger.info('User asked a question to Gemini', { query: textToSend });

    try {
      // Check if API key exists
      if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
        throw new Error("API key is missing or placeholder. Please set a valid VITE_GEMINI_API_KEY in your .env file.");
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        systemInstruction: "You are a professional, non-partisan Election Expert Assistant. Provide accurate information about the Indian electoral system. Use markdown (bolding, lists) for readability. Be concise but helpful. If asked about political parties or candidates, remain neutral and focus on the process rather than opinions."
      });

      // Gemini history MUST alternate user/model and MUST start with 'user'.
      // Our first message is a 'model' greeting, so we skip it for history.
      const history = messages
        .filter((m, i) => i > 0 || m.role === 'user') // Skip the first model greeting
        .map(m => ({
          role: m.role,
          parts: m.parts
        }));

      const chat = model.startChat({ history });
      const result = await chat.sendMessage(textToSend);
      const response = await result.response;
      const text = response.text();

      setMessages(prev => [...prev, { role: 'model', parts: [{ text }] }]);
      
      // Google Cloud Logging
      cloudLogger.info('Gemini responded successfully');
    } catch (error) {
      // Google Cloud Logging
      cloudLogger.error('AI Assistant Error', { error: error.message, stack: error.stack });
      
      console.error("AI Assistant Error:", error);
      let errorMsg = error.message || "Unknown connection error";
      
      if (errorMsg.includes("API key")) {
        errorMsg = "The Gemini API key is missing or invalid. Please check your .env configuration.";
      } else if (errorMsg.includes("fetch") || errorMsg.includes("Network")) {
        errorMsg = "Network Error: Unable to reach the AI server. Please check your internet connection.";
      } else if (errorMsg.includes("404") || errorMsg.includes("not found")) {
        errorMsg = "Model Error: The selected AI model was not found or is unavailable.";
      }
      
      setMessages(prev => [...prev, { role: 'model', parts: [{ text: `⚠️ **AI Service Error**\n\n${errorMsg}` }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([{ 
      role: 'model', 
      parts: [{ text: "History cleared. How else can I help you today?" }] 
    }]);
  };

  return (
    <div className="ai-assistant-container">
      {isOpen ? (
        <div className="ai-chat-window">
          {/* Header */}
          <div className="ai-chat-header">
            <div className="ai-header-title">
              <Sparkles className="sparkle-icon" size={18} />
              <span>Election Guide AI</span>
            </div>
            <div className="ai-header-actions">
              <button className="icon-btn action" onClick={clearChat} title="Clear Chat">
                <Trash2 size={16} />
              </button>
              <button className="icon-btn close-main" onClick={() => setIsOpen(false)} title="Close Assistant">
                <X size={22} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="ai-chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`ai-message ${msg.role}`}>
                <div className="message-content">
                  <ReactMarkdown>{msg.parts[0].text}</ReactMarkdown>
                </div>
              </div>
            ))}
            
            {/* Suggestions (only shown when no user messages yet or as a footer) */}
            {!isLoading && messages.length < 4 && (
              <div className="ai-suggestions">
                {suggestions.map((s, i) => (
                  <button key={i} className="suggestion-pill" onClick={() => handleSend(s)}>
                    {s} <ChevronRight size={12} />
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="ai-message model loading">
                <div className="typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input Area */}
          <div className="ai-chat-input">
            <div className="input-wrapper">
              <input 
                type="text" 
                placeholder="Type your question..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
              />
              <button 
                className="send-btn" 
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
              >
                <Send size={18} />
              </button>
            </div>
            <button className="close-assistant-footer" onClick={() => setIsOpen(false)}>
              Close Assistant
            </button>
          </div>
        </div>
      ) : (
        <div className="ai-fab-wrapper">
          <div className="ai-fab-tooltip">Need help? Ask me!</div>
          <button className="ai-fab pulse" onClick={() => setIsOpen(true)} aria-label="Open AI Assistant">
            <MessageSquare size={26} />
            <span className="fab-badge">AI</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default AIAssistant;


