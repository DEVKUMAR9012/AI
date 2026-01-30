import React, { useContext, useEffect, useState } from 'react';
import { ToastContext } from '../context/ToastContext';
import { CheckCircle, XCircle, Info, AlertCircle, X } from 'lucide-react';

const ToastItem = ({ toast, index, removeToast }) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (toast.duration > 0) {
      setProgress(100);
      const interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev - (100 / (toast.duration / 50));
          return newProgress <= 0 ? 0 : newProgress;
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, [toast.duration, toast.id]);

  const getToastConfig = (type) => {
    switch (type) {
      case 'success':
        return {
          icon: CheckCircle,
          bg: 'bg-emerald-50 dark:bg-emerald-950/30',
          border: 'border-emerald-200 dark:border-emerald-800/50',
          text: 'text-emerald-700 dark:text-emerald-400',
          iconColor: 'text-emerald-600 dark:text-emerald-400',
          progress: 'bg-emerald-500'
        };
      case 'error':
        return {
          icon: XCircle,
          bg: 'bg-red-50 dark:bg-red-950/30',
          border: 'border-red-200 dark:border-red-800/50',
          text: 'text-red-700 dark:text-red-400',
          iconColor: 'text-red-600 dark:text-red-400',
          progress: 'bg-red-500'
        };
      case 'warning':
        return {
          icon: AlertCircle,
          bg: 'bg-amber-50 dark:bg-amber-950/30',
          border: 'border-amber-200 dark:border-amber-800/50',
          text: 'text-amber-700 dark:text-amber-400',
          iconColor: 'text-amber-600 dark:text-amber-400',
          progress: 'bg-amber-500'
        };
      default:
        return {
          icon: Info,
          bg: 'bg-blue-50 dark:bg-blue-950/30',
          border: 'border-blue-200 dark:border-blue-800/50',
          text: 'text-blue-700 dark:text-blue-400',
          iconColor: 'text-blue-600 dark:text-blue-400',
          progress: 'bg-blue-500'
        };
    }
  };

  const config = getToastConfig(toast.type);
  const Icon = config.icon;

  return (
    <div
      className={`pointer-events-auto bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border ${config.border} rounded-xl shadow-xl p-4 animate-slide-up flex items-start gap-3 min-w-[320px] max-w-md`}
      style={{ animationDelay: `${index * 50}ms` }}
      role="alert"
      aria-live="polite"
    >
      <div className={`flex-shrink-0 ${config.iconColor}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${config.text}`}>{toast.message}</p>
        {toast.duration > 0 && (
          <div className="mt-2 h-1 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
            <div
              className={`h-full ${config.progress} transition-all duration-50 ease-linear`}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
      <button
        onClick={() => removeToast(toast.id)}
        className={`flex-shrink-0 ${config.text} hover:opacity-70 transition-opacity p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5`}
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

const ToastContainer = () => {
  const { toasts, removeToast } = useContext(ToastContext);

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 pointer-events-none max-w-md w-full md:w-auto">
      {toasts.map((toast, index) => (
        <ToastItem key={toast.id} toast={toast} index={index} removeToast={removeToast} />
      ))}
    </div>
  );
};

export default ToastContainer;