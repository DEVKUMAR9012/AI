import React, { useState } from 'react';
import { Video, Calendar, Clock, User, LogIn, CheckCircle } from 'lucide-react';

const JoinClass = () => {
  const [classCode, setClassCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [joinSuccess, setJoinSuccess] = useState(null);

  const upcomingClasses = [
    { id: 1, subject: 'Advanced Data Structures', time: '10:00 AM', instructor: 'Dr. Smith', code: 'DSA-101', link: '#' },
    { id: 2, subject: 'Database Management Systems', time: '11:30 AM', instructor: 'Prof. Johnson', code: 'DBMS-202', link: '#' },
    { id: 3, subject: 'Operating Systems', time: '02:00 PM', instructor: 'Dr. Williams', code: 'OS-303', link: '#' },
  ];

  const handleJoin = (e) => {
    e.preventDefault();
    if (!classCode.trim()) return;

    setIsJoining(true);
    setJoinSuccess(null);

    // Mock join process
    setTimeout(() => {
      setIsJoining(false);
      setJoinSuccess(`Successfully joined class with code: ${classCode}`);
      setClassCode('');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Join a Class</h1>
          <p className="text-gray-600 dark:text-gray-300">Enter a class code to join a live session or view upcoming classes.</p>
        </div>

        {/* Join Class Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
          <form onSubmit={handleJoin} className="max-w-md mx-auto">
            <div className="flex flex-col space-y-4">
              <label htmlFor="classCode" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Class Code
              </label>
              <div className="flex gap-4">
                <input
                  type="text"
                  id="classCode"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  placeholder="e.g. DSA-101"
                  className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500 px-4 py-2"
                />
                <button
                  type="submit"
                  disabled={isJoining || !classCode.trim()}
                  className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                >
                  {isJoining ? 'Joining...' : (
                    <>
                      <LogIn className="w-4 h-4 mr-2" />
                      Join
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {joinSuccess && (
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              {joinSuccess}
            </div>
          )}
        </div>

        {/* Upcoming Classes */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-blue-500" />
            Upcoming Classes
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {upcomingClasses.map((cls) => (
              <div key={cls.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                    <Video className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                    {cls.code}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{cls.subject}</h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    {cls.time}
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    {cls.instructor}
                  </div>
                </div>
                <a 
                  href={cls.link}
                  onClick={(e) => e.preventDefault()} // Mock link
                  className="block w-full text-center px-4 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
                >
                  Join Session
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default JoinClass;
