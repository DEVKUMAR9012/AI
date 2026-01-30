import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const MetricCard = ({ title, value, trend, chart, icon: Icon, color = 'blue', size = 'medium' }) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return 'p-3';
      case 'large':
        return 'p-6';
      default:
        return 'p-4';
    }
  };

  const getColorStyles = () => {
    const colors = {
      blue: 'from-blue-500 to-cyan-600',
      green: 'from-green-500 to-emerald-600',
      purple: 'from-purple-500 to-pink-600',
      orange: 'from-orange-500 to-red-600',
      gray: 'from-gray-500 to-gray-600'
    };
    return colors[color] || colors.blue;
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    
    const trendValue = parseFloat(trend.replace(/[^0-9.-]/g, ''));
    
    if (trendValue > 0) {
      return <TrendingUp className="h-4 w-4 text-green-500" />;
    } else if (trendValue < 0) {
      return <TrendingDown className="h-4 w-4 text-red-500" />;
    } else {
      return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTrendColor = () => {
    if (!trend) return 'text-gray-500 dark:text-gray-400';
    
    const trendValue = parseFloat(trend.replace(/[^0-9.-]/g, ''));
    
    if (trendValue > 0) {
      return 'text-green-600 dark:text-green-400';
    } else if (trendValue < 0) {
      return 'text-red-600 dark:text-red-400';
    } else {
      return 'text-gray-600 dark:text-gray-400';
    }
  };

  const renderChart = () => {
    if (!chart || !chart.length) return null;
    
    const maxValue = Math.max(...chart.map(d => d.value));
    const minValue = Math.min(...chart.map(d => d.value));
    const range = maxValue - minValue || 1;
    
    return (
      <div className="mt-4 h-16 flex items-end justify-between space-x-1">
        {chart.map((point, index) => {
          const height = ((point.value - minValue) / range) * 100;
          return (
            <div
              key={index}
              className="flex-1 bg-gradient-to-t from-primary-500 to-primary-600 rounded-t"
              style={{ height: `${Math.max(10, height)}%` }}
              title={`${point.label}: ${point.value}`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-200 ${getSizeStyles()}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {Icon && (
            <div className={`p-2 rounded-lg bg-gradient-to-r ${getColorStyles()} text-white`}>
              <Icon className="h-5 w-5" />
            </div>
          )}
          <h3 className="text-sm font-medium text-gray-900 dark:text-white">
            {title}
          </h3>
        </div>
        
        {trend && (
          <div className="flex items-center space-x-1">
            {getTrendIcon()}
            <span className={`text-xs font-medium ${getTrendColor()}`}>
              {trend}
            </span>
          </div>
        )}
      </div>
      
      <div className="mb-3">
        <div className="text-2xl font-bold text-gray-900 dark:text-white">
          {value}
        </div>
      </div>
      
      {renderChart()}
    </div>
  );
};

export default MetricCard;