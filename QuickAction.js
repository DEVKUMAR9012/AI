import React from 'react';

const QuickAction = ({ icon: Icon, label, color, onClick, variant = 'default' }) => {
  const getButtonStyles = () => {
    const baseStyles = 'flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer';
    
    if (variant === 'outline') {
      return `${baseStyles} border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800`;
    }
    
    return `${baseStyles} ${color} text-white shadow-lg hover:shadow-xl`;
  };

  return (
    <div 
      onClick={onClick}
      className={getButtonStyles()}
    >
      <div className="mb-2">
        <Icon className="h-6 w-6" />
      </div>
      <span className="text-sm font-medium text-center leading-tight">
        {label}
      </span>
    </div>
  );
};

export default QuickAction;