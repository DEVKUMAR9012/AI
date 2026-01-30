import React from 'react';

const ChatMessage = ({ message, role = 'assistant' }) => {
  const isUser = role === 'user';
  const text = typeof message === 'string' ? message : message.answer;

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[75%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-blue-600 text-white rounded-br-none'
            : 'bg-gray-800 text-gray-200 rounded-bl-none border border-white/10'
        }`}
      >
        {text}
      </div>
    </div>
  );
};

export default ChatMessage;
