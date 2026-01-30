import React from 'react';
import { Trophy, Star, Target, Award, Zap, BookOpen, Users, Clock } from 'lucide-react';

const AchievementBadge = ({ icon: Icon, title, unlocked, progress, maxProgress, variant = 'default' }) => {
  const getBadgeStyles = () => {
    const baseStyles = 'flex flex-col items-center p-3 rounded-xl border transition-all duration-200';
    
    if (unlocked) {
      switch (variant) {
        case 'gold':
          return `${baseStyles} bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 border-yellow-300 dark:border-yellow-600 text-yellow-800 dark:text-yellow-200`;
        case 'silver':
          return `${baseStyles} bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 border-gray-300 dark:border-gray-500 text-gray-800 dark:text-gray-200`;
        case 'bronze':
          return `${baseStyles} bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900 dark:to-orange-800 border-orange-300 dark:border-orange-600 text-orange-800 dark:text-orange-200`;
        default:
          return `${baseStyles} bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 border-primary-300 dark:border-primary-600 text-primary-800 dark:text-primary-200`;
      }
    } else {
      return `${baseStyles} bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 opacity-60`;
    }
  };

  const getIconStyles = () => {
    return unlocked 
      ? 'text-current' 
      : 'text-gray-400 dark:text-gray-500';
  };

  return (
    <div className={getBadgeStyles()}>
      <div className={`mb-2 ${getIconStyles()}`}>
        <Icon className="h-8 w-8" />
      </div>
      
      <h3 className="text-xs font-semibold text-center mb-1 leading-tight">
        {title}
      </h3>
      
      {progress !== undefined && maxProgress && (
        <div className="w-full mt-2">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-500 dark:text-gray-400">Progress</span>
            <span className="font-medium">{progress}/{maxProgress}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1">
            <div 
              className={`h-1 rounded-full transition-all duration-300 ${
                unlocked 
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600' 
                  : 'bg-gray-400 dark:bg-gray-600'
              }`}
              style={{ width: `${Math.min(100, (progress / maxProgress) * 100)}%` }}
            />
          </div>
        </div>
      )}
      
      {!unlocked && progress === undefined && (
        <div className="text-xs text-center text-gray-500 dark:text-gray-400 mt-1">
          🔒 Locked
        </div>
      )}
      
      {unlocked && (
        <div className="absolute -top-1 -right-1">
          <div className="bg-green-500 text-white rounded-full p-1">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

// Predefined achievement configurations
export const AchievementTypes = {
  FIRST_QUERY: { icon: Zap, title: "First Query", variant: "bronze" },
  QUERY_MASTER: { icon: BookOpen, title: "Query Master", variant: "gold" },
  STUDY_STREAK: { icon: Target, title: "Study Streak", variant: "silver" },
  TEAM_PLAYER: { icon: Users, title: "Team Player", variant: "default" },
  TIME_KEEPER: { icon: Clock, title: "Time Keeper", variant: "silver" },
  STAR_STUDENT: { icon: Star, title: "Star Student", variant: "gold" },
  CHAMPION: { icon: Trophy, title: "Champion", variant: "gold" },
  SCHOLAR: { icon: Award, title: "Scholar", variant: "silver" }
};

export default AchievementBadge;