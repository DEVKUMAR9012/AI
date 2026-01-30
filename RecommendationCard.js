import React from 'react';
import { BookOpen, Users, Video, FileText, Star } from 'lucide-react';

const RecommendationCard = ({ type, title, description, image, name, commonInterests, rating, duration, onClick }) => {
  const getIcon = () => {
    switch (type) {
      case 'course':
        return <BookOpen className="h-5 w-5" />;
      case 'article':
        return <FileText className="h-5 w-5" />;
      case 'peer':
        return <Users className="h-5 w-5" />;
      case 'video':
        return <Video className="h-5 w-5" />;
      default:
        return <BookOpen className="h-5 w-5" />;
    }
  };

  const getCardStyles = () => {
    const baseStyles = "bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 cursor-pointer";
    
    switch (type) {
      case 'course':
        return `${baseStyles} hover:border-blue-300 dark:hover:border-blue-600`;
      case 'article':
        return `${baseStyles} hover:border-green-300 dark:hover:border-green-600`;
      case 'peer':
        return `${baseStyles} hover:border-purple-300 dark:hover:border-purple-600`;
      case 'video':
        return `${baseStyles} hover:border-red-300 dark:hover:border-red-600`;
      default:
        return baseStyles;
    }
  };

  const getHeaderColor = () => {
    switch (type) {
      case 'course':
        return 'text-blue-600 dark:text-blue-400';
      case 'article':
        return 'text-green-600 dark:text-green-400';
      case 'peer':
        return 'text-purple-600 dark:text-purple-400';
      case 'video':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className={getCardStyles()} onClick={onClick}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className={`p-2 rounded-lg bg-opacity-20 ${getHeaderColor()}`}>
            {getIcon()}
          </div>
          <span className={`text-xs font-medium uppercase tracking-wide ${getHeaderColor()}`}>
            {type}
          </span>
        </div>
        {rating && (
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{rating}</span>
          </div>
        )}
        {duration && (
          <span className="text-xs text-gray-500 dark:text-gray-400">{duration}</span>
        )}
      </div>

      {/* Content */}
      <div className="mb-3">
        {name ? (
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
              {name.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">{name}</h3>
              {commonInterests && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Common: {commonInterests.join(', ')}
                </p>
              )}
            </div>
          </div>
        ) : (
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
        )}
        
        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {description}
          </p>
        )}
      </div>

      {/* Image placeholder */}
      {image && (
        <div className="w-full h-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg mb-3 flex items-center justify-center">
          <span className="text-gray-400 dark:text-gray-500 text-sm">Image Preview</span>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
          {type === 'peer' ? (
            <>
              <Users className="h-3 w-3" />
              <span>Study Buddy</span>
            </>
          ) : (
            <>
              {getIcon()}
              <span>Recommended for you</span>
            </>
          )}
        </div>
        
        <button className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
          type === 'peer' 
            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-purple-800'
            : 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200 hover:bg-primary-200 dark:hover:bg-primary-800'
        }`}>
          {type === 'peer' ? 'Connect' : 'Start'}
        </button>
      </div>
    </div>
  );
};

export default RecommendationCard;