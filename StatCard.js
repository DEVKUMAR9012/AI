import React, { useState, useEffect, useRef } from 'react';

const StatCard = ({ title, value, subtitle, icon: Icon, gradient }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const animationRef = useRef(null);
  
  // Safely parse value
  const isPercentage = value && typeof value === 'string' && value.includes('%');
  const numericValue = isPercentage ? parseFloat(value) : Number(value);
  const isValidNumber = !isNaN(numericValue) && isFinite(numericValue);

  useEffect(() => {
    if (!isValidNumber) {
      setDisplayValue(value || 0);
      return;
    }

    const duration = 1500;
    const steps = 60;
    const increment = numericValue / steps;
    const stepDuration = duration / steps;
    let current = 0;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Use easing function for smoother animation
      const easedProgress = progress < 0.5 
        ? 2 * progress * progress 
        : -1 + (4 - 2 * progress) * progress;
      
      current = easedProgress * numericValue;
      
      // Keep 2 decimal places for smoother display
      const display = isPercentage 
        ? Math.round(current * 10) / 10  // 1 decimal for percentages
        : Math.round(current * 100) / 100; // 2 decimals for others
      
      setDisplayValue(display);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Ensure final value is exact
        setDisplayValue(isPercentage ? Math.round(numericValue * 10) / 10 : numericValue);
      }
    };

    // Start animation with slight delay
    const timeoutId = setTimeout(() => {
      animationRef.current = requestAnimationFrame(animate);
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [numericValue, isValidNumber, isPercentage]);

  // Format display value
  const formatValue = (val) => {
    if (!isValidNumber) return val;
    
    if (isPercentage) {
      // Show 1 decimal for percentages during animation, none at the end
      const finalVal = val === numericValue ? Math.round(val) : Math.round(val * 10) / 10;
      return `${finalVal}%`;
    }
    
    // For numbers, show no decimals for integers, max 2 for decimals
    if (Number.isInteger(val)) return val.toString();
    return val.toFixed(2);
  };

  const finalValue = formatValue(displayValue);

  return (
    <div className="group relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-sm hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-black/50 transition-all duration-300 hover:-translate-y-1 animate-slide-up">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1 tracking-tight">
            {finalValue}
          </p>
          {subtitle && (
            <p className="text-[12px] text-gray-500 dark:text-gray-500 font-medium">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`w-14 h-14 rounded-2xl ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 flex-shrink-0 ml-4`}>
          {Icon && <Icon className="w-7 h-7 text-white" />}
        </div>
      </div>
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/0 to-primary-500/0 group-hover:to-primary-500/5 dark:group-hover:to-primary-500/10 pointer-events-none transition-all duration-300" />
    </div>
  );
};

export default StatCard;