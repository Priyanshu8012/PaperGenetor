import { useState } from 'react';
import { 
  Users, TrendingUp, FileText, BookOpen, Activity, Sparkles, 
  UserPlus, ClipboardList, Calendar, ArrowUpRight, Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const { user, getUsersByAdmin } = useAuth();
  const [timeRange, setTimeRange] = useState('7D');
  
  const myUsers = getUsersByAdmin(user?.id);

  const stats = [
    { 
      title: 'My Users', 
      count: myUsers.length, 
      icon: Users, 
      gradient: 'from-emerald-500 to-teal-600',
      trend: 'Total registered'
    },
    { 
      title: 'Active Users', 
      count: myUsers.filter(u => u.status === 'active').length, 
      icon: UserPlus, 
      gradient: 'from-lime-500 to-green-600',
      trend: 'Currently active'
    },
    { 
      title: 'Tests Created', 
      count: 24, 
      icon: ClipboardList, 
      gradient: 'from-pink-500 to-rose-600',
      trend: '+5 this week'
    },
    { 
      title: 'Questions Added', 
      count: 156, 
      icon: BookOpen, 
      gradient: 'from-purple-500 to-violet-600',
      trend: '+32 this month'
    },
  ];

  const chartData = [
    { date: 'Mon', users: 5, tests: 12 },
    { date: 'Tue', users: 7, tests: 15 },
    { date: 'Wed', users: 8, tests: 18 },
    { date: 'Thu', users: 10, tests: 20 },
    { date: 'Fri', users: 12, tests: 22 },
    { date: 'Sat', users: 14, tests: 24 },
    { date: 'Sun', users: myUsers.length, tests: 24 },
  ];

  const recentActivity = [
    { action: 'New user registered', user: 'Rahul Kumar', time: '5 min ago', type: 'user' },
    { action: 'Test completed', user: 'Priya Singh', time: '15 min ago', type: 'test' },
    { action: 'Questions added', user: 'You', time: '1 hour ago', type: 'question' },
    { action: 'User profile updated', user: 'Amit Patel', time: '2 hours ago', type: 'update' },
  ];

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
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              Welcome, {user?.name?.split(' ')[0]}!
              <Sparkles size={28} className="text-emerald-400" />
            </h1>
            <p className="text-[var(--text-muted)]">Manage your users and content from here</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card group cursor-pointer">
            <div className={`absolute -inset-px bg-gradient-to-r ${stat.gradient} rounded-[1.5rem] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
            
            <div className="relative">
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={24} className="text-white" />
                </div>
              </div>
              
              <div className="mb-3">
                <h3 className="text-[var(--text-secondary)] text-sm font-medium mb-1">{stat.title}</h3>
                <span className="text-4xl font-bold text-white">{stat.count}</span>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-emerald-400">
                <TrendingUp size={12} />
                <span className="font-medium">{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Chart */}
        <div className="lg:col-span-2 card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity size={20} className="text-emerald-400" />
                Growth Overview
              </h3>
              <p className="text-sm text-[var(--text-muted)] mt-1">User registrations and test activity</p>
            </div>
            <div className="flex gap-1 bg-[var(--surface-dark)] p-1.5 rounded-xl border border-[var(--border)]">
              {['7D', '30D', '90D'].map((range) => (
                <button
                  key={range}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                    timeRange === range 
                      ? 'bg-gradient-to-r from-emerald-500 to-lime-500 text-white shadow-lg' 
                      : 'text-[var(--text-muted)] hover:text-white hover:bg-[var(--surface-light)]'
                  }`}
                  onClick={() => setTimeRange(range)}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorUsersAdmin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTestsAdmin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#84cc16" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#84cc16" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="users" name="Users" stroke="#10b981" strokeWidth={3} fill="url(#colorUsersAdmin)" />
                <Area type="monotone" dataKey="tests" name="Tests" stroke="#84cc16" strokeWidth={3} fill="url(#colorTestsAdmin)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
            <Clock size={18} className="text-lime-400" />
            Recent Activity
          </h3>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--surface-light)] transition-all cursor-pointer group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  activity.type === 'user' ? 'bg-emerald-500/10 text-emerald-400' :
                  activity.type === 'test' ? 'bg-lime-500/10 text-lime-400' :
                  activity.type === 'question' ? 'bg-pink-500/10 text-pink-400' :
                  'bg-blue-500/10 text-blue-400'
                }`}>
                  {activity.type === 'user' && <UserPlus size={18} />}
                  {activity.type === 'test' && <ClipboardList size={18} />}
                  {activity.type === 'question' && <BookOpen size={18} />}
                  {activity.type === 'update' && <Activity size={18} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium truncate">{activity.action}</p>
                  <p className="text-xs text-[var(--text-muted)]">{activity.user} • {activity.time}</p>
                </div>
                <ArrowUpRight size={14} className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Users */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Users size={18} className="text-emerald-400" />
            My Users
          </h3>
          <span className="badge badge-primary">{myUsers.length} Total</span>
        </div>
        
        {myUsers.length > 0 ? (
          <div className="space-y-3">
            {myUsers.slice(0, 5).map((usr) => (
              <div key={usr.id} className="flex items-center gap-4 p-4 rounded-xl bg-[var(--surface-dark)] border border-[var(--border)] hover:border-emerald-500/30 transition-all">
                <img 
                  src={usr.avatar} 
                  alt={usr.name} 
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/30"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">{usr.name}</h4>
                  <p className="text-xs text-[var(--text-muted)]">{usr.email}</p>
                </div>
                <span className={`badge ${usr.status === 'active' ? 'badge-success' : 'badge-error'}`}>
                  {usr.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Users size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No users yet</h3>
            <p className="text-[var(--text-muted)]">Create your first user to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

