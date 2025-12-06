import { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Shield, 
  TrendingUp, 
  Crown,
  CheckCircle,
  Clock,
  XCircle,
  Sparkles,
  Activity
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SuperAdminDashboard = () => {
  const { admins, users } = useAuth();
  const [timeRange, setTimeRange] = useState('7D');

  const activeAdmins = admins.filter(a => a.status === 'active').length;
  const pendingAdmins = admins.filter(a => a.status === 'pending').length;
  const totalUsers = users.length;

  const stats = [
    { 
      title: 'Total Admins', 
      count: admins.length, 
      icon: Users, 
      gradient: 'from-amber-500 to-orange-600',
      trend: `+${activeAdmins} active`
    },
    { 
      title: 'Pending Approvals', 
      count: pendingAdmins, 
      icon: Clock, 
      gradient: 'from-yellow-500 to-amber-600',
      trend: 'Awaiting review'
    },
    { 
      title: 'Total Users', 
      count: totalUsers, 
      icon: UserPlus, 
      gradient: 'from-emerald-500 to-teal-600',
      trend: 'Across all admins'
    },
    { 
      title: 'System Health', 
      count: '99.9%', 
      icon: Activity, 
      gradient: 'from-green-500 to-emerald-600',
      trend: 'Uptime'
    },
  ];

  const chartData = [
    { date: 'Mon', admins: 5, users: 120 },
    { date: 'Tue', admins: 6, users: 145 },
    { date: 'Wed', admins: 6, users: 160 },
    { date: 'Thu', admins: 7, users: 180 },
    { date: 'Fri', admins: 8, users: 195 },
    { date: 'Sat', admins: 8, users: 210 },
    { date: 'Sun', admins: admins.length, users: totalUsers },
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
              Super Admin Dashboard
              <Crown size={28} className="text-amber-400" />
            </h1>
            <p className="text-[var(--text-muted)]">Master control panel - Manage all administrators</p>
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
              
              <div className="flex items-center gap-2 text-xs text-amber-400">
                <TrendingUp size={12} />
                <span className="font-medium">{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chart & Recent Admins */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Growth Chart */}
        <div className="lg:col-span-2 card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Activity size={20} className="text-amber-400" />
                Platform Growth
              </h3>
              <p className="text-sm text-[var(--text-muted)] mt-1">Admin and user registrations</p>
            </div>
            <div className="flex gap-1 bg-[var(--surface-dark)] p-1.5 rounded-xl border border-[var(--border)]">
              {['7D', '30D', '90D', '1Y'].map((range) => (
                <button
                  key={range}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                    timeRange === range 
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg' 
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
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAdmins" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="admins" name="Admins" stroke="#f59e0b" strokeWidth={3} fill="url(#colorAdmins)" />
                <Area type="monotone" dataKey="users" name="Users" stroke="#10b981" strokeWidth={3} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Admins */}
        <div className="card">
          <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
            <Users size={18} className="text-amber-400" />
            Recent Admins
          </h3>
          
          <div className="space-y-4">
            {admins.slice(-5).reverse().map((admin) => (
              <div key={admin.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--surface-light)] transition-all cursor-pointer group">
                <img 
                  src={admin.avatar} 
                  alt={admin.name} 
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-amber-500/30"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{admin.name}</p>
                  <p className="text-xs text-[var(--text-muted)] truncate">{admin.email}</p>
                </div>
                <span className={`badge ${
                  admin.status === 'active' ? 'badge-success' : 
                  admin.status === 'pending' ? 'badge-warning' : 'badge-error'
                }`}>
                  {admin.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Admin Status Overview */}
      <div className="card">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6">
          <Shield size={18} className="text-amber-400" />
          Admin Status Overview
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle size={24} className="text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Active Admins</span>
            </div>
            <p className="text-3xl font-bold text-white">{activeAdmins}</p>
          </div>
          
          <div className="p-5 rounded-xl bg-amber-500/10 border border-amber-500/20">
            <div className="flex items-center gap-3 mb-3">
              <Clock size={24} className="text-amber-400" />
              <span className="text-amber-400 font-semibold">Pending Approval</span>
            </div>
            <p className="text-3xl font-bold text-white">{pendingAdmins}</p>
          </div>
          
          <div className="p-5 rounded-xl bg-red-500/10 border border-red-500/20">
            <div className="flex items-center gap-3 mb-3">
              <XCircle size={24} className="text-red-400" />
              <span className="text-red-400 font-semibold">Inactive Admins</span>
            </div>
            <p className="text-3xl font-bold text-white">{admins.filter(a => a.status === 'inactive').length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;

