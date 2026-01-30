import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

const ChatInput = () => {
  const [query, setQuery] = useState('');
  const { sendMessage, loading } = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    sendMessage(query);
    setQuery('');
  };

  const handleClick = () => {
    if (!query.trim()) return;
    sendMessage(query);
    setQuery('');
  };

  return (
    <div className="space-y-2">
      <div className="bg-gray-900 border border-white/10 rounded-xl p-3 flex gap-3">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type your question... (/exam /code /debug /project)"
          className="flex-1 bg-transparent resize-none outline-none text-gray-200 placeholder-gray-500 text-sm"
          rows={2}
        />
        <button
          type="button"
          onClick={handleClick}
          disabled={loading || !query.trim()}
          className="bg-blue-600 hover:bg-blue-700 px-4 rounded-lg text-white text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-gray-400">
        Modes:
        <span className="font-mono bg-gray-800 px-1 ml-1 rounded">/exam</span>
        <span className="font-mono bg-gray-800 px-1 ml-1 rounded">/code</span>
        <span className="font-mono bg-gray-800 px-1 ml-1 rounded">/debug</span>
        <span className="font-mono bg-gray-800 px-1 ml-1 rounded">/project</span>
      </p>
    </div>
  );
};

export default ChatInput;
