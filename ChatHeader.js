import React from 'react';
import { Sparkles } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

const ChatHeader = () => {
  const {
    subject,
    setSubject,
    difficulty,
    setDifficulty,
    subjects,
    difficulties,
    modes,
    mode,
    setMode,
  } = useChat();

  return (
    <div className="mb-4">
      <h2 className="text-2xl font-bold text-[#E5E7EB] mb-4 flex items-center">
        <Sparkles className="w-6 h-6 text-blue-500 mr-2" />
        AI Academic Assistant
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-gray-900 text-gray-100 text-sm focus:ring-blue-500 focus:border-blue-500"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-gray-900 text-gray-100 text-sm focus:ring-blue-500 focus:border-blue-500"
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Modes</label>
          <div className="flex flex-wrap gap-2">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1 text-xs rounded-full border border-white/10 ${
                  mode === m ? 'bg-blue-600 text-white' : 'bg-gray-900 text-gray-300 hover:bg-gray-800'
                }`}
              >
                /{m}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;
