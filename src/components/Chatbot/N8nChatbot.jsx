import { useEffect, useRef, useState } from 'react';
import { createChat } from '@n8n/chat';

/**
 * N8nChatbot Component
 * Official n8n chat widget integration with custom auto-expand and styling
 *
 * Features:
 * - Uses official @n8n/chat package
 * - Auto-expands after 5 seconds
 * - Custom styling to match portfolio theme
 * - Seamless integration with n8n RAG workflow
 */
const N8nChatbot = () => {
  const chatRef = useRef(null);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);

  useEffect(() => {
    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      console.error('N8N webhook URL not configured in .env file');
      return;
    }

    // Initialize n8n chat widget
    const chat = createChat({
      webhookUrl: webhookUrl,
      webhookConfig: {
        method: 'POST',
        headers: {},
      },
      target: '#n8n-chat',
      mode: 'window', // 'window' for popup widget, 'fullscreen' for full page
      chatInputKey: 'chatInput',
      chatSessionKey: 'sessionId',
      metadata: {},
      showWelcomeScreen: false,
      defaultLanguage: 'en',
      initialMessages: [
        "Hi! I can answer questions about Anas's experience, projects, and skills. How can I help?"
      ],
      i18n: {
        en: {
          title: 'AI Assistant',
          subtitle: 'Ask me anything about Anas',
          footer: '',
          getStarted: 'Start conversation',
          inputPlaceholder: 'Type your message...',
        },
      },
    });

    chatRef.current = chat;

    // Auto-open chat after 5 seconds
    if (!hasAutoOpened) {
      const timer = setTimeout(() => {
        chat.open();
        setHasAutoOpened(true);
      }, 5000);

      return () => {
        clearTimeout(timer);
        if (chatRef.current) {
          // Cleanup if needed
        }
      };
    }
  }, [hasAutoOpened]);

  return (
    <>
      {/* Container for n8n chat widget */}
      <div id="n8n-chat" />

      {/* Enhanced custom styles to match portfolio theme */}
      <style>{`
        /* ===================================
           n8n Chat Widget Custom Styling
           Matches Portfolio Dark Theme with Glassmorphism
           =================================== */

        /* Override n8n chat CSS variables */
        @n8n-chat {
          /* Portfolio Colors */
          --chat--color-primary: #839cb5;
          --chat--color-primary-shade-50: #a8bece;
          --chat--color-primary-shade-100: #2d2d38;
          --chat--color-secondary: #d9ecff;
          --chat--color-white: #ffffff;
          --chat--color-light: #d9ecff;
          --chat--color-light-shade-50: #e5f3ff;
          --chat--color-light-shade-100: #c5dfff;
          --chat--color-medium: #839cb5;
          --chat--color-dark: #0e0e10;
          --chat--color-disabled: #666666;
          --chat--color-typing: #839cb5;

          /* Spacing & Layout */
          --chat--spacing: 1rem;
          --chat--border-radius: 1rem;
          --chat--transition-duration: 0.3s;

          /* Window Dimensions */
          --chat--window--width: 24rem;
          --chat--window--height: 31.25rem;

          /* Header Styling */
          --chat--header--height: 4rem;
          --chat--header--padding: 1rem;
          --chat--header--background: #0e0e10;
          --chat--header--color: #d9ecff;

          /* Message Styling */
          --chat--message--font-size: 0.875rem;
          --chat--message--padding: 0.75rem 1rem;
          --chat--message--border-radius: 1rem;

          /* Bot Messages */
          --chat--message--bot--background: #282732;
          --chat--message--bot--color: #d9ecff;
          --chat--message--bot--border: 1px solid rgba(255, 255, 255, 0.1);

          /* User Messages */
          --chat--message--user--background: #839cb5;
          --chat--message--user--color: #ffffff;
          --chat--message--user--border: none;

          /* Input Styling */
          --chat--input--background: #282732;
          --chat--input--color: #d9ecff;
          --chat--input--border: 1px solid rgba(255, 255, 255, 0.1);
          --chat--textarea--height: 3rem;

          /* Font */
          --chat--font-family: "Mona Sans", sans-serif;
        }

        /* Container positioning */
        #n8n-chat {
          position: fixed;
          bottom: 1rem;
          right: 1rem;
          z-index: 999;
          font-family: "Mona Sans", sans-serif;
        }

        /* ===================================
           Floating Button Styling
           =================================== */

        .n8n-chat .chat-toggle {
          width: 4rem !important;
          height: 4rem !important;
          border-radius: 50% !important;
          background: linear-gradient(135deg, #839cb5 0%, #2d2d38 100%) !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3),
                      0 4px 6px -2px rgba(0, 0, 0, 0.2) !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
          border: none !important;
          position: relative !important;
          overflow: hidden !important;
        }

        /* Hover glow effect */
        .n8n-chat .chat-toggle::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.2);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .n8n-chat .chat-toggle:hover::before {
          opacity: 1;
        }

        .n8n-chat .chat-toggle:hover {
          background: linear-gradient(135deg, #2d2d38 0%, #839cb5 100%) !important;
          box-shadow: 0 15px 20px -3px rgba(0, 0, 0, 0.4),
                      0 6px 8px -2px rgba(0, 0, 0, 0.3),
                      0 0 20px rgba(131, 156, 181, 0.3) !important;
          transform: scale(1.05) !important;
        }

        .n8n-chat .chat-toggle:active {
          transform: scale(0.95) !important;
        }

        /* Button icon */
        .n8n-chat .chat-toggle svg {
          width: 1.75rem !important;
          height: 1.75rem !important;
          color: #ffffff !important;
        }

        /* ===================================
           Chat Window Styling
           =================================== */

        .n8n-chat .chat-window {
          background: rgba(14, 14, 16, 0.95) !important;
          backdrop-filter: blur(16px) saturate(180%) !important;
          -webkit-backdrop-filter: blur(16px) saturate(180%) !important;
          border: 1px solid rgba(131, 156, 181, 0.2) !important;
          border-radius: 1rem !important;
          box-shadow:
            0 20px 25px -5px rgba(0, 0, 0, 0.5),
            0 10px 10px -5px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(131, 156, 181, 0.1) !important;
          overflow: hidden !important;
        }

        /* ===================================
           Header Styling
           =================================== */

        .n8n-chat .chat-header {
          background: #0e0e10 !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
          padding: 1rem !important;
        }

        .n8n-chat .chat-header-title {
          color: #d9ecff !important;
          font-size: 1rem !important;
          font-weight: 600 !important;
        }

        .n8n-chat .chat-header-subtitle {
          color: rgba(217, 236, 255, 0.6) !important;
          font-size: 0.75rem !important;
        }

        /* Close button */
        .n8n-chat .chat-header-close {
          background: rgba(255, 255, 255, 0.1) !important;
          border-radius: 0.5rem !important;
          transition: all 0.2s ease !important;
        }

        .n8n-chat .chat-header-close:hover {
          background: rgba(255, 255, 255, 0.2) !important;
          transform: rotate(90deg) !important;
        }

        /* ===================================
           Messages Area Styling
           =================================== */

        .n8n-chat .chat-messages-container {
          background: transparent !important;
          padding: 1rem !important;
        }

        .n8n-chat .chat-messages-list {
          scrollbar-width: thin;
          scrollbar-color: rgba(131, 156, 181, 0.5) rgba(255, 255, 255, 0.05);
        }

        /* Custom scrollbar for webkit browsers */
        .n8n-chat .chat-messages-list::-webkit-scrollbar {
          width: 6px;
        }

        .n8n-chat .chat-messages-list::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }

        .n8n-chat .chat-messages-list::-webkit-scrollbar-thumb {
          background: rgba(131, 156, 181, 0.5);
          border-radius: 3px;
          transition: background 0.2s ease;
        }

        .n8n-chat .chat-messages-list::-webkit-scrollbar-thumb:hover {
          background: rgba(131, 156, 181, 0.8);
        }

        /* ===================================
           Message Bubbles
           =================================== */

        /* Bot messages */
        .n8n-chat .chat-message-from-bot {
          background: #282732 !important;
          color: #d9ecff !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 1rem !important;
          padding: 0.75rem 1rem !important;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;
          animation: slideInLeft 0.3s ease-out !important;
        }

        /* User messages */
        .n8n-chat .chat-message-from-user {
          background: #839cb5 !important;
          color: #ffffff !important;
          border: none !important;
          border-radius: 1rem !important;
          padding: 0.75rem 1rem !important;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;
          animation: slideInRight 0.3s ease-out !important;
        }

        /* Message text */
        .n8n-chat .chat-message-text {
          font-size: 0.875rem !important;
          line-height: 1.5 !important;
          word-wrap: break-word !important;
        }

        /* Message timestamp */
        .n8n-chat .chat-message-timestamp {
          color: rgba(217, 236, 255, 0.6) !important;
          font-size: 0.625rem !important;
          margin-top: 0.25rem !important;
        }

        /* ===================================
           Typing Indicator
           =================================== */

        .n8n-chat .chat-message-typing {
          background: #282732 !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 1rem !important;
          padding: 0.75rem 1rem !important;
        }

        .n8n-chat .chat-message-typing-dot {
          background: #839cb5 !important;
          animation: typingBounce 1.4s infinite ease-in-out !important;
        }

        .n8n-chat .chat-message-typing-dot:nth-child(2) {
          animation-delay: 0.2s !important;
        }

        .n8n-chat .chat-message-typing-dot:nth-child(3) {
          animation-delay: 0.4s !important;
        }

        /* ===================================
           Input Area Styling
           =================================== */

        .n8n-chat .chat-input-container {
          background: #0e0e10 !important;
          border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
          padding: 1rem !important;
        }

        .n8n-chat .chat-input-wrapper {
          background: #282732 !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 0.75rem !important;
          transition: all 0.2s ease !important;
        }

        .n8n-chat .chat-input-wrapper:focus-within {
          border-color: #839cb5 !important;
          box-shadow: 0 0 0 2px rgba(131, 156, 181, 0.2) !important;
        }

        .n8n-chat .chat-input {
          background: transparent !important;
          color: #d9ecff !important;
          font-size: 0.875rem !important;
          padding: 0.75rem 1rem !important;
          font-family: "Mona Sans", sans-serif !important;
        }

        .n8n-chat .chat-input::placeholder {
          color: rgba(217, 236, 255, 0.5) !important;
        }

        .n8n-chat .chat-input:focus {
          outline: none !important;
        }

        /* Send button */
        .n8n-chat .chat-input-send-button {
          background: #839cb5 !important;
          color: #ffffff !important;
          border-radius: 0.5rem !important;
          padding: 0.5rem 1rem !important;
          transition: all 0.2s ease !important;
          border: none !important;
        }

        .n8n-chat .chat-input-send-button:hover {
          background: #2d2d38 !important;
          transform: translateY(-1px) !important;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2) !important;
        }

        .n8n-chat .chat-input-send-button:active {
          transform: translateY(0) !important;
        }

        .n8n-chat .chat-input-send-button:disabled {
          background: rgba(131, 156, 181, 0.3) !important;
          cursor: not-allowed !important;
          opacity: 0.5 !important;
        }

        /* ===================================
           Animations
           =================================== */

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes typingBounce {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* ===================================
           Responsive Design
           =================================== */

        @media (max-width: 768px) {
          #n8n-chat {
            bottom: 0.5rem;
            right: 0.5rem;
          }

          .n8n-chat .chat-window {
            width: calc(100vw - 1rem) !important;
            height: 500px !important;
            max-width: 24rem;
            bottom: 0.5rem !important;
            right: 0.5rem !important;
          }

          .n8n-chat .chat-toggle {
            width: 3.5rem !important;
            height: 3.5rem !important;
          }

          .n8n-chat .chat-toggle svg {
            width: 1.5rem !important;
            height: 1.5rem !important;
          }
        }

        @media (max-width: 480px) {
          .n8n-chat .chat-window {
            width: calc(100vw - 1rem) !important;
            height: calc(100vh - 1rem) !important;
            max-height: 600px;
          }
        }

        /* ===================================
           Dark Mode Enhancements
           =================================== */

        /* Ensure links are visible in dark mode */
        .n8n-chat a {
          color: #839cb5 !important;
          text-decoration: underline !important;
        }

        .n8n-chat a:hover {
          color: #a8bece !important;
        }

        /* Code blocks styling (if bot sends code) */
        .n8n-chat pre {
          background: #0e0e10 !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 0.5rem !important;
          padding: 0.75rem !important;
          overflow-x: auto !important;
        }

        .n8n-chat code {
          color: #d9ecff !important;
          font-family: 'Courier New', monospace !important;
        }
      `}</style>
    </>
  );
};

export default N8nChatbot;
