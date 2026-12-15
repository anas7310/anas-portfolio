import { useState, useRef, useEffect } from 'react';
import { IoSend } from 'react-icons/io5';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

/**
 * ChatInput Component
 * Input field for users to type and send messages
 *
 * @param {Object} props
 * @param {Function} props.onSend - Callback function when message is sent
 * @param {boolean} props.isLoading - Whether bot is currently responding
 * @param {boolean} props.autoFocus - Whether to auto-focus input on mount
 */
const ChatInput = ({ onSend, isLoading, autoFocus = false }) => {
  const [input, setInput] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedInput = input.trim();
    if (trimmedInput && !isLoading) {
      onSend(trimmedInput);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    // Submit on Enter (but not Shift+Enter for multiline)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 p-4 border-t border-white/10 bg-black-100"
    >
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask me anything..."
        disabled={isLoading}
        className="flex-1 bg-black-200 text-white-50 rounded-lg px-4 py-2.5
                   placeholder:text-white-50/50
                   focus:outline-none focus:ring-2 focus:ring-blue-50
                   disabled:opacity-50 disabled:cursor-not-allowed
                   transition-all duration-200"
        maxLength={500}
      />
      <button
        type="submit"
        disabled={isLoading || !input.trim()}
        className="bg-blue-50 text-white rounded-lg px-4 py-2.5
                   hover:bg-blue-100 transition-colors duration-200
                   disabled:opacity-50 disabled:cursor-not-allowed
                   flex items-center justify-center min-w-[48px]"
        aria-label="Send message"
      >
        {isLoading ? (
          <AiOutlineLoading3Quarters className="w-5 h-5 animate-spin" />
        ) : (
          <IoSend className="w-5 h-5" />
        )}
      </button>
    </form>
  );
};

export default ChatInput;
