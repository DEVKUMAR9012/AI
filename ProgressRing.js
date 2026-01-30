import React from 'react';

const ProgressRing = ({ title, progress, color = "from-blue-500 to-cyan-500", size = 120 }) => {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center p-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          className="transform -rotate-90"
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
          {/* Gradient definition */}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color.includes('blue') ? '#3B82F6' : color.includes('purple') ? '#8B5CF6' : color.includes('green') ? '#10B981' : '#3B82F6'} />
              <stop offset="100%" stopColor={color.includes('cyan') ? '#06B6D4' : color.includes('pink') ? '#EC4899' : color.includes('emerald') ? '#059669' : '#06B6D4'} />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Progress text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            {progress}%
          </span>
        </div>
      </div>
      
      <h3 className="mt-3 text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
        {title}
      </h3>
    </div>
  );
};

export default ProgressRing;