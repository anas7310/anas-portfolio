/**
 * Chatbot API Utility
 * Handles communication with n8n RAG workflow webhook
 */

/**
 * Generate a unique session ID for maintaining conversation context
 * @returns {string} Unique session identifier
 */
export const generateSessionId = () => {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Send message to n8n webhook and get AI response
 * @param {string} message - User's message
 * @param {string} sessionId - Conversation session ID
 * @returns {Promise<Object>} Response object with success status and message
 */
export const sendMessageToN8N = async (message, sessionId) => {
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
        action: 'sendMessage',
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
 * Format timestamp for display
 * @param {Date} timestamp - Message timestamp
 * @returns {string} Formatted time string (HH:MM)
 */
export const formatTime = (timestamp) => {
  if (!timestamp) return '';

  const date = timestamp instanceof Date ? timestamp : new Date(timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  return `${hours}:${minutes}`;
};
