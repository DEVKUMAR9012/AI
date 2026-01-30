import React from 'react';
import { Users, Clock, Video, Calendar, User, ExternalLink } from 'lucide-react';

const LiveSessionCard = ({ topic, host, participants, duration, startTime, subject, isLive = true, onJoin, onViewDetails }) => {
  const getSubjectColor = (subject) => {
    const colors = {
      'Mathematics': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Physics': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Chemistry': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Biology': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
      'Computer Science': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'Literature': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      'History': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
    };
    return colors[subject] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'Now';
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTimeRemaining = (startTime) => {
    if (!startTime) return 'Live Now';
    const now = new Date();
    const start = new Date(startTime);
    const diffMs = start - now;
    
    if (diffMs <= 0) return 'Live Now';
    
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const remainingMins = diffMins % 60;
    
    if (diffHours > 0) {
      return `In ${diffHours}h ${remainingMins}m`;
    } else {
      return `In ${remainingMins}m`;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {isLive && (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-red-600 dark:text-red-400">LIVE</span>
            </div>
          )}
          {subject && (
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubjectColor(subject)}`}>
              {subject}
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
          <Clock className="h-3 w-3" />
          <span>{duration}</span>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {topic}
        </h3>
        
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
          <User className="h-4 w-4" />
          <span>{host}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <Users className="h-4 w-4" />
          <span>{participants} participants</span>
        </div>
        
        {startTime && (
          <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mt-2">
            <Calendar className="h-4 w-4" />
            <span>{formatTime(startTime)}</span>
            <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">
              ({getTimeRemaining(startTime)})
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button
          onClick={onJoin}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 text-sm font-medium"
        >
          <Video className="h-4 w-4" />
          <span>Join Session</span>
        </button>
        
        <button
          onClick={onViewDetails}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          title="View Details"
        >
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default LiveSessionCard;