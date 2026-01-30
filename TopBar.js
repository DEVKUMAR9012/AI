import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { SidebarContext } from '../context/SidebarContext';
import { Award, Menu } from 'lucide-react';

const TopBar = () => {
  const { user } = useContext(AuthContext);
  const { toggle } = useContext(SidebarContext);
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <header className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 px-6 py-5 flex items-center justify-between">
      {/* Mobile Menu Button */}
      <button
        onClick={toggle}
        className="md:hidden p-2 rounded-xl hover:bg-gray-100/80 dark:hover:bg-gray-800/80 text-gray-600 dark:text-gray-400 mr-3 transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
        aria-label="Toggle navigation menu"
        aria-expanded="false"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center font-bold shadow-sm">
            {(user?.name?.[0] || 'S').toUpperCase()}
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight truncate">
            {greeting}, {user?.name?.split(' ')[0] || 'Student'}!
          </h1>
        </div>
        <p className="text-[14px] text-gray-500 dark:text-gray-400">
          Welcome back to your academic assistant
        </p>
      </div>
      
      {/* XP Badge */}
      <div className="hidden md:flex items-center gap-2.5 bg-gradient-to-br from-primary-500/10 via-primary-500/5 to-transparent dark:from-primary-500/20 dark:via-primary-500/10 backdrop-blur-sm border border-primary-200/50 dark:border-primary-800/50 px-4 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
          <Award className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Total XP</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">2,450</p>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
