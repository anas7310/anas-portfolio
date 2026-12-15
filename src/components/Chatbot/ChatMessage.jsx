import { cn } from '../../lib/utils';
import { formatTime } from '../../lib/chatbotApi';

/**
 * ChatMessage Component
 * Displays individual chat messages with different styling for user and bot messages
 *
 * @param {Object} props
 * @param {Object} props.message - Message object containing text, timestamp, and type
 * @param {boolean} props.isBot - Whether the message is from the bot
 */
const ChatMessage = ({ message, isBot }) => {
  return (
    <div
      className={cn(
        'flex mb-3 animate-fadeIn',
        isBot ? 'justify-start' : 'justify-end'
      )}
    >
      <div
        className={cn(
          'max-w-[75%] rounded-2xl px-4 py-2.5 shadow-md',
          isBot
            ? 'bg-black-200 text-white-50 border border-white/10'
            : 'bg-blue-50 text-white'
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
          {message.text}
        </p>
        {message.timestamp && (
          <span className="text-xs opacity-60 mt-1 block">
            {formatTime(message.timestamp)}
          </span>
        )}
      </div>
    </div>
  );
};

/**
 * TypingIndicator Component
 * Shows animated dots while bot is typing
 */
export const TypingIndicator = () => {
  return (
    <div className="flex justify-start mb-3">
      <div className="bg-black-200 text-white-50 border border-white/10 rounded-2xl px-4 py-2.5 shadow-md">
        <div className="typing-indicator flex gap-1">
          <span className="w-2 h-2 bg-blue-50 rounded-full"></span>
          <span className="w-2 h-2 bg-blue-50 rounded-full"></span>
          <span className="w-2 h-2 bg-blue-50 rounded-full"></span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
