import { 
  Users, 
  FileText, 
  BookOpen, 
  TrendingUp,
  Plus,
  Activity,
  Clock,
  ArrowUpRight,
  GraduationCap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
  const { currentUser, getUsersForAdmin } = useAuth();
  const users = getUsersForAdmin();
  
  const stats = [
    { 
      title: 'Total Students', 
      count: users.length, 
      icon: Users, 
      gradient: 'from-emerald-500 to-teal-600',
      trend: 'Registered users'
    },
    { 
      title: 'Active Students', 
      count: users.filter(u => u.status === 'active').length, 
      icon: GraduationCap, 
      gradient: 'from-lime-500 to-green-600',
      trend: 'Currently active'
    },
    { 
      title: 'Tests Created', 
      count: 12, 
      icon: FileText, 
      gradient: 'from-pink-500 to-rose-600',
      trend: '+3 this week'
    },
    { 
      title: 'Questions Bank', 
      count: 450, 
      icon: BookOpen, 
      gradient: 'from-amber-500 to-orange-600',
      trend: 'Total questions'
    },
  ];

  const recentUsers = users.slice(-5).reverse();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center gap-3">
              Welcome, {currentUser?.name}!
              <Activity size={28} className="text-emerald-400" />
            </h1>
            <p className="text-[var(--text-muted)]">
              {currentUser?.instituteName || 'Your Institute'} Dashboard
            </p>
          </div>
          <Link to="/admin/users" className="btn btn-primary py-2.5 px-5">
            <Plus size={16} />
            Add New Student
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
              
              <div className="flex items-center gap-2 text-xs text-emerald-400">
                <TrendingUp size={12} />
                <span className="font-medium">{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Users & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Users */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Users size={20} className="text-emerald-400" />
              Recent Students
            </h3>
            <Link to="/admin/users" className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentUsers.length > 0 ? recentUsers.map((user) => (
              <div 
                key={user.id} 
                className="flex items-center gap-4 p-4 rounded-xl bg-[var(--surface-dark)] border border-[var(--border)] hover:border-emerald-500/30 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-lime-500/10 flex items-center justify-center text-xl font-bold text-emerald-400">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate group-hover:text-emerald-400 transition-colors">
                    {user.name}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">{user.email}</p>
                </div>
                <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-error'}`}>
                  {user.status}
                </span>
                <ArrowUpRight size={16} className="text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            )) : (
              <div className="text-center py-8 text-[var(--text-muted)]">
                <GraduationCap size={48} className="mx-auto mb-4 text-emerald-500/30" />
                <p>No students yet. Add your first student!</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Clock size={18} className="text-lime-400" />
            Quick Actions
          </h3>
          
          <div className="space-y-3">
            <Link 
              to="/admin/users"
              className="flex items-center gap-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-500/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Users size={20} className="text-emerald-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">Manage Students</h4>
                <p className="text-xs text-[var(--text-muted)]">Add, edit, remove students</p>
              </div>
            </Link>
            
            <Link 
              to="/admin/tests"
              className="flex items-center gap-4 p-4 rounded-xl bg-lime-500/10 border border-lime-500/20 hover:border-lime-500/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-lime-500/20 flex items-center justify-center">
                <FileText size={20} className="text-lime-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white group-hover:text-lime-400 transition-colors">Create Test</h4>
                <p className="text-xs text-[var(--text-muted)]">Generate new test papers</p>
              </div>
            </Link>
            
            <Link 
              to="/admin/questions"
              className="flex items-center gap-4 p-4 rounded-xl bg-pink-500/10 border border-pink-500/20 hover:border-pink-500/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
                <BookOpen size={20} className="text-pink-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white group-hover:text-pink-400 transition-colors">Question Bank</h4>
                <p className="text-xs text-[var(--text-muted)]">Manage questions</p>
              </div>
            </Link>
          </div>
          
          {/* Institute Info */}
          <div className="mt-6 p-4 bg-[var(--surface-dark)] rounded-xl border border-[var(--border)]">
            <h4 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">Institute</h4>
            <p className="text-white font-medium">{currentUser?.instituteName || 'Not Set'}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">{currentUser?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

