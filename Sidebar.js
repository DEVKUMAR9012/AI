import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { DarkModeContext } from '../context/DarkModeContext';
import { SidebarContext } from '../context/SidebarContext';
import {
  LayoutDashboard,
  Users,
  LogOut,
  Moon,
  Sun,
  GraduationCap,
  BookOpen,
  User,
  FileText,
  Bot,
  UserRound
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const { darkMode, toggleDarkMode } = useContext(DarkModeContext);
  const { isOpen, isMobile, toggle } = useContext(SidebarContext);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const mainItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'Lectures', path: '/lectures' },
    { icon: FileText, label: 'Notes', path: '/notes' },
    { icon: Bot, label: 'AI Assistant', path: '/ai' },
    { icon: Users, label: 'Study Group', path: '/groups' }
  ];

  if (user?.role === 'student') {
    mainItems.push({ icon: User, label: 'Subscription', path: '/subscription' });
  }

  const adminItems = user?.isAdmin
    ? [
        {
          icon: Users,
          label: 'Admin Panel',
          path: '/admin'
        }
      ]
    : [];

  const renderItem = (item, index) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;
    return (
      <Link
        key={item.path}
        to={item.path}
        onClick={() => {
          if (isMobile && isOpen) toggle();
        }}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
          isActive
            ? 'bg-gradient-to-r from-blue-500/20 via-blue-500/10 to-blue-500/0 text-blue-400 border border-blue-500/60 shadow-lg shadow-blue-500/40'
            : 'text-gray-400 hover:text-gray-100 hover:bg-white/5 border border-transparent'
        } hover:-translate-y-0.5`}
        style={{ animationDelay: `${index * 40}ms` }}
      >
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
            isActive ? 'bg-blue-500/80 text-white scale-110' : 'bg-white/5 text-gray-400 group-hover:bg-white/10'
          }`}
        >
          <Icon className="w-4 h-4" />
        </div>
        <span className="truncate">{item.label}</span>
      </Link>
    );
  };

  return (
    <nav
      className={`fixed left-0 top-0 h-full w-64 bg-[#0B1220] border-r border-[#1F2A44] flex flex-col z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}
    >
      <div className="px-5 pt-5 pb-4 border-b border-[#1F2A44] flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-gray-100 truncate">Smart Study Hub</div>
          <div className="text-[11px] text-gray-500 uppercase tracking-wide">Student Dashboard</div>
        </div>
      </div>

      <div className="px-5 py-4 border-b border-[#1F2A44]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-semibold">
            {(user?.name?.[0] || 'S').toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-100 truncate">
              {user?.name || 'Student User'}
            </div>
            <div className="text-[11px] text-gray-500 truncate flex items-center gap-1">
              <UserRound className="w-3 h-3" />
              <span>{user?.email || 'student@university.edu'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 py-3 space-y-6 overflow-y-auto">
        <div>
          <div className="px-2 text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Main
          </div>
          <div className="space-y-1">
            {mainItems.map((item, index) => renderItem(item, index))}
          </div>
        </div>

        {adminItems.length > 0 && (
          <div>
            <div className="px-2 text-[11px] font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Admin
            </div>
            <div className="space-y-1">
              {adminItems.map((item, index) => renderItem(item, index))}
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-4 border-t border-[#1F2A44] space-y-2">
        <button
          onClick={toggleDarkMode}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-gray-300 bg-white/5 hover:bg-white/10 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center">
              {darkMode ? <Sun className="w-4 h-4 text-yellow-300" /> : <Moon className="w-4 h-4 text-blue-300" />}
            </div>
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm text-red-300 bg-red-500/10 hover:bg-red-500/20 transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/30 flex items-center justify-center">
              <LogOut className="w-4 h-4" />
            </div>
            <span>Logout</span>
          </div>
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
