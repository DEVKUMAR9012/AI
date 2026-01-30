import React from 'react';
import { useChat } from '../context/ChatContext';
import ChatHeader from '../components/ai/ChatHeader';
import ChatInput from '../components/ai/ChatInput';
import ChatMessage from '../components/ai/ChatMessage';
import ChatHistory from '../components/ai/ChatHistory';

const ChatLayout = () => {
  const { currentResponse } = useChat();

  return (
    <div className="min-h-screen bg-[#0B1220] p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-[#111827] border border-white/10 rounded-xl p-6">
            <ChatHeader />
            <ChatInput />
          </div>
          {currentResponse && <ChatMessage message={currentResponse} />}
        </div>
        <ChatHistory />
      </div>
    </div>
  );
};

export default ChatLayout;
