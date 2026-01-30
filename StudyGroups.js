import React, { useState } from 'react';
import { Users, MessageSquare, Plus, Hash, Send, User } from 'lucide-react';

const StudyGroups = () => {
  const [groups, setGroups] = useState([
    { id: 1, name: 'DSA Warriors', subject: 'DSA', members: 12, code: 'GRP-DSA' },
    { id: 2, name: 'Web Dev Squad', subject: 'Web Dev', members: 8, code: 'GRP-WEB' },
    { id: 3, name: 'Math Geniuses', subject: 'Maths', members: 15, code: 'GRP-MTH' },
  ]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [newGroup, setNewGroup] = useState({ name: '', subject: 'DSA' });
  const [joinCode, setJoinCode] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Alice', text: 'Hey everyone, when is the next session?', time: '10:00 AM' },
    { id: 2, sender: 'Bob', text: 'I think we scheduled it for Friday.', time: '10:05 AM' },
  ]);

  const subjects = ['DSA', 'DBMS', 'CN', 'OS', 'Maths', 'Web Dev'];

  const handleCreateGroup = (e) => {
    e.preventDefault();
    if (!newGroup.name) return;
    const group = {
      id: Date.now(),
      name: newGroup.name,
      subject: newGroup.subject,
      members: 1,
      code: `GRP-${Math.floor(Math.random() * 1000)}`
    };
    setGroups([...groups, group]);
    setNewGroup({ name: '', subject: 'DSA' });
  };

  const handleJoinGroup = (e) => {
    e.preventDefault();
    if (!joinCode) return;
    // Mock join
    alert(`Joined group with code: ${joinCode}`);
    setJoinCode('');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setMessages([...messages, {
      id: Date.now(),
      sender: 'You',
      text: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setChatMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-100px)]">
        
        {/* Left Panel - Groups List */}
        <div className="lg:col-span-1 space-y-6 flex flex-col h-full">
          
          {/* Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 space-y-4">
            <h2 className="font-bold text-gray-900 dark:text-white flex items-center">
              <Users className="w-5 h-5 mr-2" /> Study Groups
            </h2>
            
            {/* Join Group */}
            <form onSubmit={handleJoinGroup} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter Code"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                className="w-full px-3 py-1.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <button type="submit" className="bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-300 dark:hover:bg-gray-500">
                Join
              </button>
            </form>

            {/* Create Group */}
            <form onSubmit={handleCreateGroup} className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-700">
              <p className="text-xs font-semibold text-gray-500 uppercase">Create New</p>
              <input
                type="text"
                placeholder="Group Name"
                value={newGroup.name}
                onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                className="w-full px-3 py-1.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <select
                value={newGroup.subject}
                onChange={(e) => setNewGroup({ ...newGroup, subject: e.target.value })}
                className="w-full px-3 py-1.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <button type="submit" className="w-full bg-purple-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-purple-700 flex items-center justify-center">
                <Plus className="w-4 h-4 mr-1" /> Create
              </button>
            </form>
          </div>

          {/* Groups List */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm flex-1 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Your Groups</h3>
            </div>
            <div className="overflow-y-auto flex-1 p-2 space-y-1">
              {groups.map(group => (
                <div 
                  key={group.id}
                  onClick={() => setSelectedGroup(group)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedGroup?.id === group.id 
                      ? 'bg-purple-50 dark:bg-purple-900/30 border-purple-200 dark:border-purple-800 border' 
                      : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">{group.name}</h4>
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-1.5 py-0.5 rounded">
                      {group.subject}
                    </span>
                  </div>
                  <div className="flex items-center text-xs text-gray-500 dark:text-gray-400 mt-1">
                    <Users className="w-3 h-3 mr-1" /> {group.members} members
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Chat Area */}
        <div className="lg:col-span-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm flex flex-col overflow-hidden">
          {selectedGroup ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold mr-3">
                    {selectedGroup.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900 dark:text-white">{selectedGroup.name}</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                      <Hash className="w-3 h-3 mr-1" /> {selectedGroup.code}
                    </p>
                  </div>
                </div>
                <div className="flex -space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs">
                      <User className="w-4 h-4 text-gray-500" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs text-gray-500">
                    +{selectedGroup.members - 3}
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 dark:bg-gray-900/50">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-lg p-3 ${
                      msg.sender === 'You' 
                        ? 'bg-purple-600 text-white rounded-br-none' 
                        : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-bl-none shadow-sm'
                    }`}>
                      {msg.sender !== 'You' && (
                        <p className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-1">{msg.sender}</p>
                      )}
                      <p className="text-sm">{msg.text}</p>
                      <p className={`text-[10px] mt-1 text-right ${msg.sender === 'You' ? 'text-purple-200' : 'text-gray-400'}`}>
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-gray-100 dark:border-gray-700">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-purple-500 focus:border-purple-500 px-4 py-2"
                  />
                  <button 
                    type="submit"
                    disabled={!chatMessage.trim()}
                    className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8">
              <MessageSquare className="w-16 h-16 mb-4 opacity-20" />
              <p className="text-lg font-medium">Select a group to start chatting</p>
              <p className="text-sm">Or create a new study group to collaborate</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default StudyGroups;
