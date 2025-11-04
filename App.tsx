import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import SuggestionChips from './components/SuggestionChips';
import { Message, Role } from './types';
import { sendMessageStreamToAI } from './services/geminiService';
import { WELCOME_MESSAGE, SUGGESTION_CHIPS } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);

  useEffect(() => {
    // Start with the welcome message from the model
    setMessages([{ role: Role.MODEL, text: WELCOME_MESSAGE }]);
  }, []);

  const handleSendMessage = async (text: string) => {
    if (isLoading) return;

    setShowSuggestions(false);
    const userMessage: Message = { role: Role.USER, text };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const stream = sendMessageStreamToAI(text);
      let firstChunk = true;

      for await (const chunk of stream) {
        if (firstChunk) {
          // Create a new message bubble for the model's response
          setMessages(prev => [...prev, { role: Role.MODEL, text: chunk }]);
          firstChunk = false;
        } else {
          // Append the chunk to the last message
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text += chunk;
            return newMessages;
          });
        }
      }
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        role: Role.MODEL,
        text: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-800 text-white font-sans">
      <Header />
      <ChatWindow messages={messages} isLoading={isLoading} />
      {showSuggestions && (
         <SuggestionChips
            suggestions={SUGGESTION_CHIPS}
            onChipClick={handleSendMessage}
            isLoading={isLoading}
        />
      )}
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
