import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Settings, LogOut, Menu, X, Crown, 
  Bell, Search, ChevronDown, Zap, Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SuperAdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/superadmin/login');
  };

  const menuItems = [
    { path: '/superadmin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/superadmin/admins', icon: Users, label: 'Manage Admins' },
    { path: '/superadmin/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] relative">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[150px]" />
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(rgba(234, 179, 8, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(234, 179, 8, 0.5) 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }}
        />
      </div>

      {/* Header */}
      <header className="h-[70px] bg-gradient-to-r from-[#0f172a]/98 via-[#0f172a]/95 to-[#0f172a]/98 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 fixed top-0 left-0 right-0 z-[200] border-b border-[var(--border-light)]">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

        <div className="flex items-center gap-4 relative z-10">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-secondary)] hover:text-amber-400 transition-all"
          >
            <Menu size={22} />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
              <Crown size={22} className="text-white" />
            </div>
            <div className="hidden md:block">
              <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                Super Admin
              </h1>
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Master Control</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <button className="p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-secondary)] hover:text-amber-400 transition-all relative">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-[#0f172a]" />
          </button>

          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 p-1.5 pr-4 bg-[var(--surface-light)] rounded-full hover:bg-amber-500/10 border border-transparent hover:border-amber-500/30 transition-all"
            >
              <img 
                src={user?.avatar} 
                alt={user?.name} 
                className="w-9 h-9 rounded-full object-cover ring-2 ring-amber-500/50"
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-white">{user?.name}</p>
                <p className="text-[10px] text-amber-400">Super Admin</p>
              </div>
              <ChevronDown size={16} className={`text-[var(--text-muted)] transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
            </button>

            {showUserMenu && (
              <div className="absolute top-full right-0 mt-3 w-56 bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-2xl border border-[var(--border-light)] shadow-2xl overflow-hidden">
                <div className="p-2">
                  <button 
                    className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 rounded-xl hover:bg-red-500/10 transition-all"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex pt-[70px] relative z-10">
        {/* Sidebar */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        <aside 
          className={`
            w-[280px] h-[calc(100vh-70px)] fixed left-0 top-[70px] z-50 
            bg-gradient-to-b from-[#0f172a]/95 via-[#0f172a]/98 to-[#020617]/95
            backdrop-blur-xl border-r border-[var(--border-light)]
            transition-transform duration-300
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0
          `}
        >
          <div className="absolute top-20 -left-20 w-40 h-40 bg-amber-500/20 rounded-full blur-[80px] pointer-events-none" />
          
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden absolute top-4 right-4 p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-muted)] hover:text-red-400 transition-all"
          >
            <X size={20} />
          </button>

          <nav className="flex flex-col gap-1.5 px-4 py-6 relative z-10">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] px-3 mb-2 flex items-center gap-2">
              <Crown size={12} className="text-amber-500" />
              Super Admin Menu
            </div>
            
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3.5 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300
                  ${isActive 
                    ? 'bg-gradient-to-r from-amber-500/15 to-orange-500/10 text-white' 
                    : 'text-[var(--text-secondary)] hover:text-white hover:bg-[var(--surface-light)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-amber-400 to-orange-400 rounded-r-full" />
                    )}
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                      isActive ? 'bg-gradient-to-br from-amber-500/30 to-orange-500/20' : 'bg-[var(--surface-light)] group-hover:bg-amber-500/20'
                    }`}>
                      <item.icon size={18} className={isActive ? 'text-amber-400' : 'text-[var(--text-secondary)]'} />
                    </div>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[var(--border)] bg-gradient-to-t from-[#020617] to-transparent">
            <div className="flex items-center justify-between px-2">
              <div>
                <p className="text-xs font-semibold text-[var(--text-secondary)]">PrepMaster</p>
                <p className="text-[10px] text-[var(--text-muted)]">Super Admin v2.0</p>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-[10px] text-amber-400 font-medium">Active</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 lg:ml-[280px] p-4 md:p-6 lg:p-8 min-h-[calc(100vh-70px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SuperAdminLayout;

