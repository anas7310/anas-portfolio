import { useState, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { cn } from '../../lib/utils';
import ChatMessage, { TypingIndicator } from './ChatMessage';
import ChatInput from './ChatInput';
import { IoChatbubbleEllipsesOutline, IoClose } from 'react-icons/io5';
import { HiSparkles } from 'react-icons/hi2';

/**
 * Generate unique session ID for conversation context
 */
const generateSessionId = () => {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Send message to n8n webhook
 */
const sendMessageToN8N = async (message, sessionId) => {
  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    console.error('N8N webhook URL not configured');
    return {
      success: false,
      error: 'Chatbot is not configured. Please contact the administrator.',
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sessionId: sessionId,
        chatInput: message,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return {
      success: true,
      message: data.output || data.message || 'I apologize, but I received an empty response.',
      sessionId: data.sessionId || sessionId,
      hasDocumentContext: data.hasDocumentContext || false,
    };
  } catch (error) {
    console.error('N8N API Error:', error);

    return {
      success: false,
      error: error.message || 'Failed to connect to chatbot service.',
    };
  }
};

/**
 * Chatbot Component
 * Floating AI chatbot widget that integrates with n8n RAG workflow
 *
 * Features:
 * - Auto-expands after 5 seconds
 * - Shows welcome message
 * - Maintains conversation context with session ID
 * - Smooth GSAP animations
 * - Responsive design matching portfolio theme
 */
const Chatbot = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasAutoExpanded, setHasAutoExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => generateSessionId());

  const messagesEndRef = useRef(null);
  const chatWindowRef = useRef(null);

  // Welcome message
  const WELCOME_MESSAGE = {
    type: 'bot',
    text: "Hi! I can answer questions about Anas's experience, projects, and skills. How can I help?",
    timestamp: new Date(),
  };

  // Auto-expand after 5 seconds
  useEffect(() => {
    if (!hasAutoExpanded) {
      const timer = setTimeout(() => {
        setIsExpanded(true);
        setHasAutoExpanded(true);
        setMessages([WELCOME_MESSAGE]);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [hasAutoExpanded]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  // GSAP animation for expand/collapse
  useGSAP(() => {
    if (chatWindowRef.current) {
      if (isExpanded) {
        gsap.fromTo(
          chatWindowRef.current,
          {
            scale: 0,
            opacity: 0,
            transformOrigin: 'bottom right',
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out',
          }
        );
      }
    }
  }, [isExpanded]);

  const toggleChatbot = () => {
    setIsExpanded(!isExpanded);

    // Add welcome message on first manual open
    if (!isExpanded && messages.length === 0) {
      setMessages([WELCOME_MESSAGE]);
    }
  };

  const handleSendMessage = async (messageText) => {
    // Add user message
    const userMessage = {
      type: 'user',
      text: messageText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    // Set loading state
    setIsLoading(true);

    try {
      // Send to n8n webhook
      const response = await sendMessageToN8N(messageText, sessionId);

      // Add bot response
      const botMessage = {
        type: 'bot',
        text: response.success
          ? response.message
          : `I apologize, but I encountered an error: ${response.error}. Please try again.`,
        timestamp: new Date(),
        hasContext: response.hasDocumentContext,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);

      // Add error message
      const errorMessage = {
        type: 'bot',
        text: 'I apologize, but something went wrong. Please try again later.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[999]">
      {!isExpanded ? (
        // Collapsed state - Floating icon button
        <button
          onClick={toggleChatbot}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-50 to-blue-100
                     hover:from-blue-100 hover:to-blue-50
                     shadow-lg hover:shadow-xl
                     flex items-center justify-center
                     transition-all duration-300
                     group relative overflow-hidden"
          aria-label="Open chatbot"
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <IoChatbubbleEllipsesOutline className="w-8 h-8 text-white relative z-10" />

          {/* Notification pulse (only if auto-expand hasn't happened) */}
          {!hasAutoExpanded && (
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          )}
        </button>
      ) : (
        // Expanded state - Chat window
        <div
          ref={chatWindowRef}
          className={cn(
            'bg-white/5 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700',
            'flex flex-col overflow-hidden',
            'w-96 h-[500px]',
            'md:w-96 max-w-[calc(100vw-2rem)]'
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black-100">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                <HiSparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white-50 font-semibold text-sm">AI Assistant</h3>
                <p className="text-white-50/60 text-xs">
                  {isLoading ? 'Typing...' : 'Online'}
                </p>
              </div>
            </div>
            <button
              onClick={toggleChatbot}
              className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"
              aria-label="Close chatbot"
            >
              <IoClose className="w-6 h-6 text-white-50" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 chatbot-messages">
            {messages.length === 0 && !isLoading && (
              <div className="flex items-center justify-center h-full">
                <p className="text-white-50/50 text-sm text-center">
                  Start a conversation...
                </p>
              </div>
            )}

            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                message={message}
                isBot={message.type === 'bot'}
              />
            ))}

            {isLoading && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <ChatInput
            onSend={handleSendMessage}
            isLoading={isLoading}
            autoFocus={isExpanded}
          />
        </div>
      )}
    </div>
  );
};

export default Chatbot;
