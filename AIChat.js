import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ChatProvider } from '../context/ChatContext';
import AIAssistant from '../components/AIAssistant';

const AIChat = () => {
  const { user } = useContext(AuthContext);

  if (!user?.subscribed) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-md w-full text-center">
          <h2 className="text-xl font-bold mb-2">Premium Feature</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">AI Assistant is available for premium users.</p>
          <Link to="/subscription" className="inline-block bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold">
            Upgrade for ₹1
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ChatProvider>
      <div className="min-h-screen bg-[#0B1220] flex items-center justify-center p-4">
        <div className="w-full max-w-5xl">
          <AIAssistant />
        </div>
      </div>
    </ChatProvider>
  );
};

export default AIChat;
