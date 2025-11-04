import React, { useEffect, useRef } from 'react';
import { Message, Role } from '../types';
import MessageBubble from './MessageBubble';
import LoadingIndicator from './LoadingIndicator';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  // Show loading indicator only if we are loading and the last message was from the user.
  const showLoadingIndicator = isLoading && messages.length > 0 && messages[messages.length - 1].role === Role.USER;

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}
      {showLoadingIndicator && <LoadingIndicator />}
    </div>
  );
};

export default ChatWindow;
