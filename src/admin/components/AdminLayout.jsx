import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  BookOpen,
  Settings, 
  LogOut, 
  Menu, 
  X,
  Zap,
  ChevronDown,
  Bell,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/users', icon: GraduationCap, label: 'Manage Students' },
    { path: '/admin/tests', icon: FileText, label: 'Tests' },
    { path: '/admin/questions', icon: BookOpen, label: 'Question Bank' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#020617]">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-lime-500/5 rounded-full blur-[150px]" />
      </div>

      {/* Header */}
      <header className="h-[70px] bg-[#0f172a]/95 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 fixed top-0 left-0 right-0 z-[200] border-b border-emerald-500/20">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-secondary)] hover:text-emerald-400 transition-all"
          >
            <Menu size={22} />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <Zap size={22} className="text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold gradient-text-primary">
                PrepMaster
              </h1>
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Admin Panel</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-secondary)] hover:text-emerald-400 transition-all">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0f172a]" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 p-1.5 pr-4 bg-[var(--surface-light)] rounded-full hover:bg-emerald-500/10 transition-all"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center text-white font-bold">
                {currentUser?.name?.charAt(0) || 'A'}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-white">{currentUser?.name}</p>
                <p className="text-[10px] text-emerald-400">{currentUser?.instituteName || 'Admin'}</p>
              </div>
              <ChevronDown size={16} className={`text-[var(--text-muted)] transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showDropdown && (
              <div className="absolute top-full right-0 mt-3 w-48 bg-[#1e293b] rounded-xl border border-emerald-500/20 shadow-xl overflow-hidden">
                <div className="p-3 border-b border-[var(--border)]">
                  <p className="text-sm font-medium text-white">{currentUser?.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{currentUser?.email}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-all"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex pt-[70px]">
        {/* Sidebar */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        <aside className={`
          w-[260px] h-[calc(100vh-70px)] fixed left-0 top-[70px] z-50 
          bg-[#0f172a]/95 backdrop-blur-xl border-r border-emerald-500/20
          transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-2 rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-[var(--surface-light)]"
          >
            <X size={20} />
          </button>

          <nav className="flex flex-col gap-1.5 p-4 pt-6">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] px-3 mb-2">
              Navigation
            </div>
            
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300
                  ${isActive 
                    ? 'bg-gradient-to-r from-emerald-500/20 to-lime-500/10 text-white' 
                    : 'text-[var(--text-secondary)] hover:text-white hover:bg-[var(--surface-light)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div className="absolute left-0 w-1 h-8 bg-gradient-to-b from-emerald-400 to-lime-400 rounded-r-full" />
                    )}
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                      isActive ? 'bg-emerald-500/20' : 'bg-[var(--surface-light)]'
                    }`}>
                      <item.icon size={18} className={isActive ? 'text-emerald-400' : ''} />
                    </div>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-emerald-500/10">
            <div className="text-center text-[var(--text-muted)] text-xs">
              <p className="text-emerald-400 font-medium">Admin Panel</p>
              <p className="mt-1">v2.0.0</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-[260px] p-4 md:p-6 lg:p-8 min-h-[calc(100vh-70px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

