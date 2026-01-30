import React from 'react';
import { Calendar, Clock, AlertCircle } from 'lucide-react';

const DeadlineItem = ({ title, date, subject, priority, description }) => {
  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
    return `In ${diffDays} days`;
  };

  const isOverdue = new Date(date) < new Date();

  return (
    <div className={`p-4 rounded-xl border transition-all hover:shadow-md ${
      isOverdue 
        ? 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800' 
        : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700'
    }`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
            {title}
          </h4>
          {description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {description}
            </p>
          )}
        </div>
        {isOverdue && (
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
        )}
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSubjectColor(subject)}`}>
            {subject}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(priority)}`}>
            {priority}
          </span>
        </div>
        
        <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="h-4 w-4" />
          <span className={isOverdue ? 'text-red-600 dark:text-red-400 font-medium' : ''}>
            {formatDate(date)}
          </span>
        </div>
      </div>
      
      {/* Progress indicator for upcoming deadlines */}
      {!isOverdue && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span>Time remaining</span>
            <span>{new Date(date).toLocaleDateString()}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
            <div 
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-1 rounded-full transition-all duration-300"
              style={{ 
                width: `${Math.max(0, Math.min(100, ((new Date(date) - new Date()) / (1000 * 60 * 60 * 24 * 30)) * 100))}%` 
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DeadlineItem;