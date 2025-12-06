import { 
  Users, 
  UserCheck, 
  Building2, 
  TrendingUp,
  Plus,
  Activity,
  Shield,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const SuperAdminDashboard = () => {
  const { getAdmins, dataStore } = useAuth();
  const admins = getAdmins();
  
  const stats = [
    { 
      title: 'Total Admins', 
      count: admins.length, 
      icon: UserCheck, 
      gradient: 'from-purple-500 to-violet-600',
      trend: '+2 this month'
    },
    { 
      title: 'Active Admins', 
      count: admins.filter(a => a.status === 'active').length, 
      icon: Shield, 
      gradient: 'from-emerald-500 to-teal-600',
      trend: 'All operational'
    },
    { 
      title: 'Pending Approval', 
      count: admins.filter(a => a.status === 'pending').length, 
      icon: Clock, 
      gradient: 'from-amber-500 to-orange-600',
      trend: 'Needs attention'
    },
    { 
      title: 'Total Users', 
      count: dataStore.users.length, 
      icon: Users, 
      gradient: 'from-pink-500 to-rose-600',
      trend: 'Across all admins'
    },
  ];

  const recentAdmins = admins.slice(-5).reverse();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              Super Admin Dashboard
              <Shield size={28} className="text-purple-400" />
            </h1>
            <p className="text-[var(--text-muted)]">Manage all admins and monitor system activity</p>
          </div>
          <Link to="/superadmin/admins" className="btn btn-primary py-2.5 px-5" style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}>
            <Plus size={16} />
            Add New Admin
          </Link>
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
              
              <div className="flex items-center gap-2 text-xs text-purple-400">
                <TrendingUp size={12} />
                <span className="font-medium">{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Admins & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Admins */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity size={20} className="text-purple-400" />
              Recent Admins
            </h3>
            <Link to="/superadmin/admins" className="text-sm text-purple-400 hover:text-purple-300 font-medium">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentAdmins.length > 0 ? recentAdmins.map((admin) => (
              <div 
                key={admin.id} 
                className="flex items-center gap-4 p-4 rounded-xl bg-[var(--surface-dark)] border border-[var(--border)] hover:border-purple-500/30 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 flex items-center justify-center text-xl font-bold text-purple-400">
                  {admin.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate group-hover:text-purple-400 transition-colors">
                    {admin.name}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">{admin.email}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    <Building2 size={10} className="inline mr-1" />
                    {admin.instituteName || 'No Institute'}
                  </p>
                </div>
                <span className={`badge ${admin.status === 'active' ? 'badge-success' : admin.status === 'pending' ? 'badge-warning' : 'badge-error'}`}>
                  {admin.status}
                </span>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            )) : (
              <div className="text-center py-8 text-[var(--text-muted)]">
                No admins found. Create your first admin!
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Shield size={18} className="text-pink-400" />
            Quick Actions
          </h3>
          
          <div className="space-y-3">
            <Link 
              to="/superadmin/admins"
              className="flex items-center gap-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:border-purple-500/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <UserCheck size={20} className="text-purple-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white group-hover:text-purple-400 transition-colors">Manage Admins</h4>
                <p className="text-xs text-[var(--text-muted)]">Create, edit, or remove admins</p>
              </div>
            </Link>
            
            <Link 
              to="/superadmin/settings"
              className="flex items-center gap-4 p-4 rounded-xl bg-pink-500/10 border border-pink-500/20 hover:border-pink-500/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
                <Building2 size={20} className="text-pink-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white group-hover:text-pink-400 transition-colors">System Settings</h4>
                <p className="text-xs text-[var(--text-muted)]">Configure global settings</p>
              </div>
            </Link>
          </div>
          
          {/* System Info */}
          <div className="mt-6 p-4 bg-[var(--surface-dark)] rounded-xl border border-[var(--border)]">
            <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">System Status</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--text-secondary)]">Server Status</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  Online
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--text-secondary)]">Version</span>
                <span className="text-[var(--text-muted)]">2.0.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;

