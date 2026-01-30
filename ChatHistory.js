import React from 'react';
import { Clock, BookOpen } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

const ChatHistory = () => {
  const { history, setCurrentResponse } = useChat();

  return (
    <div className="space-y-4">
      <div className="bg-gray-900 border border-white/10 rounded-xl p-4 h-full">
        <h3 className="text-sm font-semibold mb-3 text-gray-200 flex items-center">
          <Clock className="w-4 h-4 mr-2 text-gray-400" />
          Recent Queries
        </h3>
        <div className="space-y-4">
          {history.map((item) => (
            <div
              key={item.id}
              className="p-3 bg-gray-800 rounded-lg text-sm text-gray-300 hover:bg-gray-700 cursor-pointer"
              onClick={() => setCurrentResponse(item)}
            >
              <p className="font-medium line-clamp-2 mb-1">
                {item.question}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{item.time}</span>
                <span className="flex items-center text-blue-400">
                  View <BookOpen className="w-3 h-3 ml-1" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatHistory;
