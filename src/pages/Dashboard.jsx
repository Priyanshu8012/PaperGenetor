import { useState } from 'react';
import { 
  Users, 
  UserCheck, 
  FileText, 
  BookOpen, 
  RefreshCw,
  TrendingUp,
  Award,
  Calendar,
  ArrowUpRight,
  Sparkles,
  Activity,
  Zap,
  Target,
  Clock
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('5D');

  const stats = [
    { 
      title: 'Total Administrators', 
      count: 8, 
      icon: UserCheck, 
      gradient: 'from-emerald-500 to-teal-600',
      bgGlow: 'emerald',
      trend: '+2 this month',
      trendUp: true
    },
    { 
      title: 'Total Students', 
      count: 1250, 
      icon: Users, 
      gradient: 'from-lime-500 to-green-600',
      bgGlow: 'lime',
      trend: '+45 this week',
      trendUp: true
    },
    { 
      title: 'Papers Generated', 
      count: 156, 
      icon: FileText, 
      gradient: 'from-pink-500 to-rose-600',
      bgGlow: 'pink',
      trend: '+12 today',
      trendUp: true
    },
    { 
      title: 'Question Bank', 
      count: 5420, 
      icon: BookOpen, 
      gradient: 'from-amber-500 to-orange-600',
      bgGlow: 'amber',
      trend: '+250 this month',
      trendUp: true
    },
  ];

  const userGrowthData = [
    { date: 'Mon', students: 1180, tests: 45 },
    { date: 'Tue', students: 1195, tests: 52 },
    { date: 'Wed', students: 1210, tests: 48 },
    { date: 'Thu', students: 1230, tests: 61 },
    { date: 'Fri', students: 1250, tests: 55 },
  ];

  const weeklyTestData = [
    { day: 'Mon', completed: 45, pending: 12 },
    { day: 'Tue', completed: 52, pending: 8 },
    { day: 'Wed', completed: 48, pending: 15 },
    { day: 'Thu', completed: 61, pending: 6 },
    { day: 'Fri', completed: 55, pending: 10 },
  ];

  const recentActivities = [
    { action: 'New NEET Paper Generated', user: 'Admin Sharma', time: '2 mins ago', type: 'paper' },
    { action: 'JEE Question Set Added', user: 'Admin Verma', time: '15 mins ago', type: 'question' },
    { action: 'New Student Registered', user: 'System', time: '1 hour ago', type: 'student' },
    { action: 'Physics Chapter Updated', user: 'Admin Patel', time: '2 hours ago', type: 'update' },
    { action: 'Mock Test Scheduled', user: 'Admin Sharma', time: '3 hours ago', type: 'test' },
  ];

  const upcomingTests = [
    { name: 'NEET Full Syllabus Test', date: 'Dec 8, 2025', students: 450, status: 'Scheduled' },
    { name: 'JEE Main Practice Set', date: 'Dec 10, 2025', students: 380, status: 'Scheduled' },
    { name: 'Physics Weekly Test', date: 'Dec 12, 2025', students: 520, status: 'Draft' },
  ];

  const getActivityConfig = (type) => {
    const configs = {
      paper: { icon: FileText, color: 'emerald', bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
      question: { icon: BookOpen, color: 'lime', bg: 'bg-lime-500/10', text: 'text-lime-400' },
      student: { icon: Users, color: 'pink', bg: 'bg-pink-500/10', text: 'text-pink-400' },
      update: { icon: RefreshCw, color: 'blue', bg: 'bg-blue-500/10', text: 'text-blue-400' },
      test: { icon: Award, color: 'amber', bg: 'bg-amber-500/10', text: 'text-amber-400' },
    };
    return configs[type] || configs.paper;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1e293b] border border-[var(--border-light)] rounded-xl p-3 shadow-xl">
          <p className="text-sm text-white font-semibold mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: <span className="font-semibold">{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              Dashboard
              <Sparkles size={28} className="text-emerald-400" />
            </h1>
            <p className="text-[var(--text-muted)] text-base">Welcome back! Here's an overview of your coaching institute.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn btn-secondary py-2.5 px-5">
              <RefreshCw size={16} />
              Refresh
            </button>
            <button className="btn btn-primary py-2.5 px-5">
              <Zap size={16} />
              Quick Actions
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="stat-card group cursor-pointer"
          >
            {/* Glow Effect */}
            <div className={`absolute -inset-px bg-gradient-to-r ${stat.gradient} rounded-[1.5rem] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
            
            <div className="relative">
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={24} className="text-white" />
                </div>
                <button className="flex items-center gap-1.5 text-[var(--text-muted)] text-xs hover:text-emerald-400 px-2 py-1 rounded-lg hover:bg-emerald-500/10 transition-all">
                  <RefreshCw size={12} />
                  Sync
                </button>
              </div>
              
              <div className="mb-3">
                <h3 className="text-[var(--text-secondary)] text-sm font-medium mb-1">{stat.title}</h3>
                <span className="text-4xl font-bold text-white">{stat.count.toLocaleString()}</span>
              </div>
              
              <div className={`flex items-center gap-2 text-xs ${stat.trendUp ? 'text-emerald-400' : 'text-red-400'}`}>
                <div className={`w-6 h-6 rounded-lg ${stat.trendUp ? 'bg-emerald-500/10' : 'bg-red-500/10'} flex items-center justify-center`}>
                  <TrendingUp size={12} className={stat.trendUp ? '' : 'rotate-180'} />
                </div>
                <span className="font-medium">{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity size={20} className="text-emerald-400" />
                Growth Analytics
              </h3>
              <p className="text-sm text-[var(--text-muted)] mt-1">Track student enrollment and test activity</p>
            </div>
            <div className="flex gap-1 bg-[var(--surface-dark)] p-1.5 rounded-xl border border-[var(--border)]">
              {['1D', '5D', '1M', '1Y', 'Max'].map((range) => (
                <button
                  key={range}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                    timeRange === range 
                      ? 'bg-gradient-to-r from-emerald-500 to-lime-500 text-white shadow-lg shadow-emerald-500/25' 
                      : 'text-[var(--text-muted)] hover:text-white hover:bg-[var(--surface-light)]'
                  }`}
                  onClick={() => setTimeRange(range)}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userGrowthData}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#84cc16" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#84cc16" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="students" 
                  name="Students"
                  stroke="#10b981" 
                  strokeWidth={3}
                  fill="url(#colorStudents)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="tests" 
                  name="Tests"
                  stroke="#84cc16" 
                  strokeWidth={3}
                  fill="url(#colorTests)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex justify-center gap-8 pt-5 border-t border-[var(--border)] mt-5">
            <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <span className="w-3 h-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/50" />
              Total Students
            </span>
            <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <span className="w-3 h-3 bg-lime-500 rounded-full shadow-lg shadow-lime-500/50" />
              Tests Taken
            </span>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock size={18} className="text-lime-400" />
              Recent Activity
            </h3>
            <button className="text-xs text-emerald-400 hover:text-emerald-300 font-medium">View All</button>
          </div>
          
          <div className="flex flex-col gap-4">
            {recentActivities.map((activity, index) => {
              const config = getActivityConfig(activity.type);
              const IconComponent = config.icon;
              return (
                <div 
                  key={index} 
                  className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[var(--surface-light)] transition-all duration-200 cursor-pointer group"
                >
                  <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <IconComponent size={18} className={config.text} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white font-medium mb-1 truncate group-hover:text-emerald-400 transition-colors">{activity.action}</p>
                    <span className="text-xs text-[var(--text-muted)]">{activity.user} • {activity.time}</span>
                  </div>
                  <ArrowUpRight size={14} className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Performance */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Target size={18} className="text-pink-400" />
                Weekly Performance
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">Test completion overview</p>
            </div>
          </div>
          
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyTestData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="pending" name="Pending" fill="#f472b6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex justify-center gap-8 pt-4 border-t border-[var(--border)] mt-4">
            <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <span className="w-3 h-3 bg-emerald-500 rounded-full" />
              Completed
            </span>
            <span className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <span className="w-3 h-3 bg-pink-500 rounded-full" />
              Pending
            </span>
          </div>
        </div>

        {/* Upcoming Tests */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Calendar size={18} className="text-amber-400" />
              Upcoming Tests
            </h3>
            <button className="btn btn-ghost text-xs">View All</button>
          </div>
          
          <div className="space-y-3">
            {upcomingTests.map((test, index) => (
              <div 
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-[var(--surface-dark)] border border-[var(--border)] hover:border-emerald-500/30 transition-all duration-300 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-lime-500/10 flex items-center justify-center">
                  <FileText size={20} className="text-emerald-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate group-hover:text-emerald-400 transition-colors">{test.name}</h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {test.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      {test.students} students
                    </span>
                  </div>
                </div>
                <span className={`badge ${test.status === 'Scheduled' ? 'badge-success' : 'badge-warning'}`}>
                  {test.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
