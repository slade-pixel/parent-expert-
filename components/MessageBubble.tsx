import React, { useState, useEffect } from 'react';
import { Message, Role } from '../types';
import { AIMentorIcon, UserIcon } from './icons';

interface MessageBubbleProps {
  message: Message;
}

const renderTextWithLinks = (text: string) => {
  // Regex to find markdown style links: [text](url)
  const linkRegex = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  const parts = text.split(linkRegex);

  if (parts.length <= 1) {
    return text;
  }

  // FIX: Replaced JSX.Element with React.ReactElement to resolve 'Cannot find namespace 'JSX'' error.
  const elements = parts.reduce((acc, part, i) => {
    if (i % 3 === 0) {
      acc.push(part);
    } else if (i % 3 === 1) {
      const url = parts[i + 1];
      acc.push(
        <a 
          key={i} 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-400 font-semibold hover:underline"
        >
          {part}
        </a>
      );
    }
    return acc;
  }, [] as (string | React.ReactElement)[]);

  return <>{elements}</>;
};


const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (isUser) {
      setDisplayedText(message.text);
      return;
    }

    // This effect creates the "typing" animation for model messages
    if (displayedText.length < message.text.length) {
      const timeoutId = setTimeout(() => {
        setDisplayedText(message.text.substring(0, displayedText.length + 1));
      }, 15); // Adjust typing speed (lower is faster)
      
      return () => clearTimeout(timeoutId);
    }
  }, [displayedText, message.text, isUser]);

  const wrapperClasses = isUser ? 'flex justify-end items-start gap-3' : 'flex items-start gap-3';
  const bubbleClasses = isUser 
    ? 'bg-blue-600 rounded-2xl rounded-br-md' 
    : 'bg-slate-700 rounded-2xl rounded-bl-md';

  return (
    <div className={wrapperClasses}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center shadow-md">
            <AIMentorIcon className="w-5 h-5 text-white" />
        </div>
      )}
      <div className={`max-w-md lg:max-w-2xl px-5 py-3 text-white shadow-lg ${bubbleClasses}`}>
        <div className="whitespace-pre-wrap">{renderTextWithLinks(displayedText)}</div>
      </div>
       {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center shadow-md">
            <UserIcon className="w-5 h-5 text-slate-300" />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;