import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen,
  Users,
  Brain,
  TrendingUp,
  Plus,
  Video,
  FileText,
  Search,
  Bell,
  Calendar,
  Target,
  Trophy,
  Star,
  Clock,
  ChevronRight,
  Share2,
  Moon,
  Sun,
  Download,
  Filter,
  CheckCircle,
  AlertCircle,
  Zap,
  Award,
  TrendingDown,
  Bot
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import StatCard from '../components/StatCard';
import LearningChart from '../components/LearningChart';
import { SidebarContext } from '../context/SidebarContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { isOpen } = useContext(SidebarContext);
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  // Mock data
  const deadlines = [
    { id: 1, title: 'Linear Algebra Assignment', date: 'Tomorrow', subject: 'Mathematics', priority: 'high' },
    { id: 2, title: 'Physics Lab Report', date: 'Oct 28', subject: 'Physics', priority: 'medium' },
    { id: 3, title: 'AI Project Proposal', date: 'Nov 5', subject: 'Computer Science', priority: 'low' },
  ];

  const achievements = [
    { id: 1, icon: Trophy, title: 'Quick Learner', unlocked: true },
    { id: 2, icon: Target, title: 'Perfect Week', unlocked: true },
    { id: 3, icon: Zap, title: 'Query Master', unlocked: false },
    { id: 4, icon: Award, title: 'Top Contributor', unlocked: true },
  ];

  const liveSessions = [
    { id: 1, topic: 'Calculus Review', host: 'Dr. Smith', participants: 24, duration: '45 min', status: 'live' },
    { id: 2, topic: 'Python for ML', host: 'Sarah Chen', participants: 18, duration: '60 min', status: 'starting' },
  ];

  const resources = [
    { id: 1, type: 'pdf', title: 'AI Handbook', uploadedBy: 'Prof. Lee', size: '2.4 MB', date: '2 days ago' },
    { id: 2, type: 'video', title: 'ML Tutorial', duration: '15:30', views: '1.2k', date: '1 week ago' },
    { id: 3, type: 'pdf', title: 'Data Structures Guide', uploadedBy: 'Dr. Wilson', size: '3.1 MB', date: '3 days ago' },
    { id: 4, type: 'article', title: 'Quantum Computing Basics', uploadedBy: 'Team AI', size: '1.8 MB', date: 'Today' },
  ];

  const notifications = [
    { id: 1, title: 'New reply to your query', time: '5 min ago', read: false },
    { id: 2, title: 'Study group session starting', time: '1 hour ago', read: true },
    { id: 3, title: 'Assignment graded: A+', time: '2 hours ago', read: false },
  ];

  const progressData = [
    { subject: 'Mathematics', progress: 75, color: 'from-blue-500 to-cyan-500' },
    { subject: 'Physics', progress: 60, color: 'from-purple-500 to-pink-500' },
    { subject: 'Computer Science', progress: 90, color: 'from-green-500 to-emerald-500' },
    { subject: 'Biology', progress: 45, color: 'from-orange-500 to-red-500' },
  ];

  const recommendations = [
    { 
      id: 1, 
      type: 'course', 
      title: 'Advanced Python', 
      description: 'Based on your recent queries', 
      tags: ['Programming', 'Intermediate'] 
    },
    { 
      id: 2, 
      type: 'article', 
      title: 'Machine Learning Trends 2024', 
      description: 'Popular in your network', 
      tags: ['AI', 'Research'] 
    },
    { 
      id: 3, 
      type: 'peer', 
      title: 'Connect with Alex Johnson', 
      description: 'Similar interests: AI, Data Science', 
      tags: ['Networking'] 
    },
  ];

  const metrics = [
    { title: 'Accuracy Rate', value: '92%', trend: '+5%', positive: true, icon: Target },
    { title: 'Response Time', value: '3.2s', trend: '-0.5s', positive: true, icon: Clock },
    { title: 'Satisfaction', value: '4.8', trend: '+0.2', positive: true, icon: Star },
  ];

  const quickActions = [
    { icon: Plus, label: 'New Query', color: 'from-blue-500 to-blue-600', path: '/ai' },
    { icon: Video, label: 'Join Class', color: 'from-blue-500 to-blue-600', path: '/class' },
    { icon: FileText, label: 'Upload Notes', color: 'from-blue-500 to-blue-600', path: '/notes' },
    { icon: Users, label: 'Study Group', color: 'from-blue-500 to-blue-600', path: '/groups' },
  ];

  const activities = [
    { time: '10 min ago', activity: 'Completed "Calculus Integration" quiz', points: '+50 XP', type: 'quiz' },
    { time: '2 hours ago', activity: 'Asked AI about "Machine Learning basics"', points: '+20 XP', type: 'query' },
    { time: 'Yesterday', activity: 'Joined "Data Structures" study group', points: '+30 XP', type: 'group' },
    { time: '2 days ago', activity: 'Uploaded research paper draft', points: '+100 XP', type: 'upload' },
    { time: '3 days ago', activity: 'Completed 7-day streak', points: '+70 XP', type: 'achievement' },
  ];

  const filteredActivities = activeFilter === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === activeFilter);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const exportDashboardData = () => alert('Exporting dashboard data...');

  const ProgressRing = ({ title, progress }) => (
    <div className="flex flex-col items-center p-4 bg-white/5 rounded-xl border border-[#1F2A44]">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#1F2937"
            strokeWidth="10"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${progress * 2.827} 282.7`}
            transform="rotate(-90 50 50)"
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-100">{progress}%</span>
        </div>
      </div>
      <span className="mt-2 text-sm font-medium text-gray-200">{title}</span>
    </div>
  );

  const DeadlineItem = ({ title, date, subject, priority }) => (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/50 dark:bg-gray-900/50 hover:bg-white/70 dark:hover:bg-gray-900/70 transition-colors">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg ${
          priority === 'high' ? 'bg-red-100 dark:bg-red-900/30' :
          priority === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
          'bg-green-100 dark:bg-green-900/30'
        }`}>
          <Calendar className={`w-5 h-5 ${
            priority === 'high' ? 'text-red-600 dark:text-red-400' :
            priority === 'medium' ? 'text-yellow-600 dark:text-yellow-400' :
            'text-green-600 dark:text-green-400'
          }`} />
        </div>
        <div>
          <h4 className="font-medium text-gray-900 dark:text-white">{title}</h4>
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-gray-500 dark:text-gray-400">{date}</span>
            <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs">
              {subject}
            </span>
          </div>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </div>
  );

  const QuickAction = ({ icon: Icon, label, color, onClick }) => (
    <button
      onClick={onClick}
      className="flex flex-col items-start justify-between h-28 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-[#1F2A44] px-4 py-3 text-sm text-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all"
    >
      <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center mb-2">
        <Icon className="w-5 h-5 text-blue-400" />
      </div>
      <span className="font-medium">{label}</span>
      <span className="text-[11px] text-gray-500">Tap to continue</span>
    </button>
  );

  const RecommendationCard = ({ type, title, description, tags }) => (
    <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:border-primary-300 dark:hover:border-primary-600 transition-colors">
      <div className="flex items-center mb-3">
        <div className={`p-2 rounded-lg ${
          type === 'course' ? 'bg-blue-100 dark:bg-blue-900/30' :
          type === 'article' ? 'bg-purple-100 dark:bg-purple-900/30' :
          'bg-green-100 dark:bg-green-900/30'
        }`}>
          {type === 'course' && <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
          {type === 'article' && <FileText className="w-5 h-5 text-purple-600 dark:text-purple-400" />}
          {type === 'peer' && <Users className="w-5 h-5 text-green-600 dark:text-green-400" />}
        </div>
        <span className="ml-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
          {type}
        </span>
      </div>
      <h4 className="font-bold text-gray-900 dark:text-white mb-2">{title}</h4>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{description}</p>
      <div className="flex flex-wrap gap-1">
        {tags.map((tag, index) => (
          <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-xs rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  const AchievementBadge = ({ icon: Icon, title, unlocked }) => (
    <div className={`relative p-3 rounded-xl ${unlocked ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : 'bg-gray-200 dark:bg-gray-800'} transition-transform hover:scale-110`}>
      <Icon className={`w-6 h-6 ${unlocked ? 'text-white' : 'text-gray-400'}`} />
      {!unlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl">
          <span className="text-white text-xs font-bold">?</span>
        </div>
      )}
      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-xs font-medium bg-white dark:bg-gray-900 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-700">
        {title}
      </div>
    </div>
  );

  const LiveSessionCard = ({ topic, host, participants, duration, status }) => (
    <div className="p-4 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl border border-primary-200 dark:border-primary-700">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white">{topic}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">Host: {host}</p>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-semibold ${status === 'live' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
          {status === 'live' ? 'LIVE' : 'STARTING'}
        </div>
      </div>
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-gray-600 dark:text-gray-400">
            <Users className="w-4 h-4 mr-1" />
            {participants}
          </span>
          <span className="flex items-center text-gray-600 dark:text-gray-400">
            <Clock className="w-4 h-4 mr-1" />
            {duration}
          </span>
        </div>
        <button className="px-3 py-1 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors">
          Join
        </button>
      </div>
    </div>
  );

  const MetricCard = ({ title, value, trend, positive, icon: Icon }) => (
    <div className="p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</h4>
        <Icon className="w-5 h-5 text-primary-500" />
      </div>
      <div className="flex items-end justify-between">
        <div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
          <div className={`flex items-center text-sm ${positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {positive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
            {trend}
          </div>
        </div>
      </div>
    </div>
  );

  const ResourceCard = ({ type, title, uploadedBy, size, duration, views, date }) => (
    <div className="p-3 bg-white/50 dark:bg-gray-900/50 rounded-lg hover:bg-white/70 dark:hover:bg-gray-900/70 transition-colors">
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-lg ${
          type === 'pdf' ? 'bg-red-100 dark:bg-red-900/30' :
          type === 'video' ? 'bg-blue-100 dark:bg-blue-900/30' :
          'bg-green-100 dark:bg-green-900/30'
        }`}>
          {type === 'pdf' && <FileText className="w-5 h-5 text-red-600 dark:text-red-400" />}
          {type === 'video' && <Video className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
          {type === 'article' && <BookOpen className="w-5 h-5 text-green-600 dark:text-green-400" />}
        </div>
        <div className="flex-1 min-w-0">
          <h5 className="font-medium text-gray-900 dark:text-white truncate">{title}</h5>
          <p className="text-xs text-gray-500 dark:text-gray-400">{uploadedBy}</p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
              {size && <span>{size}</span>}
              {duration && <span>{duration}</span>}
              {views && <span>{views} views</span>}
            </div>
            <span className="text-xs text-gray-400 dark:text-gray-500">{date}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const NotificationList = () => (
    <div className="space-y-2">
      {notifications.map(notification => (
        <div key={notification.id} className={`p-3 rounded-lg ${notification.read ? 'bg-gray-50 dark:bg-gray-800' : 'bg-primary-50 dark:bg-primary-900/20'}`}>
          <div className="flex items-start space-x-3">
            {!notification.read && (
              <div className="w-2 h-2 mt-2 bg-primary-500 rounded-full"></div>
            )}
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{notification.time}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0B1220]">
      <Sidebar />
      <div className={`transition-all duration-300 ${isOpen ? 'md:ml-64' : 'ml-0'}`}>
        <TopBar />
        <main className="p-4 md:p-6 space-y-6">
          <section className="flex flex-col lg:flex-row justify-between gap-4 items-start">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-100 tracking-tight">
                Your Learning Overview
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Track queries, progress and upcoming work in one place.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={exportDashboardData}
                className="inline-flex items-center px-3 py-2 rounded-xl bg-white/5 border border-[#1F2A44] text-xs font-medium text-gray-200 hover:bg-white/10 transition-all"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Summary
              </button>
            </div>
          </section>

          <section>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <QuickAction key={index} {...action} onClick={() => navigate(action.path)} />
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                Learning
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <StatCard
                  title="Total Queries"
                  value="45"
                  subtitle="This month"
                  icon={Brain}
                  gradient="from-blue-500 to-blue-600"
                />
                <StatCard
                  title="Learning Hours"
                  value="24.5"
                  subtitle="This week"
                  icon={BookOpen}
                  gradient="from-blue-500 to-blue-600"
                />
              </div>
            </div>
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                Performance
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <StatCard
                  title="Completion Rate"
                  value="85%"
                  subtitle="Last 30 days"
                  icon={TrendingUp}
                  gradient="from-blue-500 to-blue-600"
                />
                <StatCard
                  title="Satisfaction"
                  value="4.8"
                  subtitle="Student feedback"
                  icon={Star}
                  gradient="from-blue-500 to-blue-600"
                />
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-[#1F2A44] rounded-2xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-200 mb-3">Learning Activity</h3>
              <LearningChart />
            </div>
            <div className="bg-white/5 border border-[#1F2A44] rounded-2xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-200 mb-3">Subject Progress</h3>
              <div className="grid grid-cols-2 gap-4">
                {progressData.map((item, index) => (
                  <ProgressRing key={index} title={item.subject} progress={item.progress} />
                ))}
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-[#1F2A44] rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-gray-200">Upcoming Tasks</h3>
                <Calendar className="w-4 h-4 text-gray-500" />
              </div>
              <div className="space-y-3">
                {deadlines.map(deadline => (
                  <DeadlineItem key={deadline.id} {...deadline} />
                ))}
              </div>
            </div>
            <div className="bg-white/5 border border-[#1F2A44] rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-gray-200">Live Study Sessions</h3>
                <div className="px-2 py-1 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-semibold rounded-full">
                  LIVE NOW
                </div>
              </div>
              <div className="space-y-4">
                {liveSessions.map(session => (
                  <LiveSessionCard key={session.id} {...session} />
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
