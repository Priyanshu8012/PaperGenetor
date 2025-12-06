import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, User, Settings, Menu, Bell, Search, Zap, Sparkles } from 'lucide-react';

const Header = ({ user, onLogout, onToggleSidebar }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);
  const notificationRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const notifications = [
    { id: 1, title: 'New student enrolled', time: '2 min ago', type: 'success' },
    { id: 2, title: 'Test paper submitted', time: '15 min ago', type: 'info' },
    { id: 3, title: 'Server maintenance', time: '1 hour ago', type: 'warning' },
  ];

  return (
    <header className="h-[70px] bg-gradient-to-r from-[#0f172a]/98 via-[#0f172a]/95 to-[#0f172a]/98 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 fixed top-0 left-0 right-0 z-[200] border-b border-[var(--border-light)]">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-20 bg-emerald-500/5 blur-3xl" />
        <div className="absolute top-0 right-1/4 w-96 h-20 bg-lime-500/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      </div>

      {/* Left Section */}
      <div className="flex items-center gap-4 relative z-10">
        {/* Mobile Menu Button */}
        <button 
          onClick={onToggleSidebar}
          className="lg:hidden p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-secondary)] hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300"
        >
          <Menu size={22} />
        </button>
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/25 animate-pulse">
            <Zap size={22} className="text-white" />
          </div>
          <div className="hidden md:block">
            <h1 className="text-xl font-bold gradient-text-primary flex items-center gap-2">
              PrepMaster
              <Sparkles size={16} className="text-lime-400" />
            </h1>
            <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Coaching Management</p>
          </div>
        </div>
      </div>

      {/* Center - Search (Hidden on mobile) */}
      <div className="hidden lg:flex flex-1 max-w-lg mx-8">
        <div className="search-box w-full">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search students, tests, questions..." 
            className="w-full"
          />
          <kbd className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)] bg-[var(--surface)] rounded border border-[var(--border)]">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 relative z-10">
        {/* Mobile Search */}
        <button className="lg:hidden p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-secondary)] hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300">
          <Search size={20} />
        </button>

        {/* Notifications */}
        <div ref={notificationRef} className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-secondary)] hover:text-emerald-400 hover:bg-emerald-500/10 transition-all duration-300"
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0f172a] animate-pulse" />
          </button>

          {showNotifications && (
            <div className="absolute top-full right-0 mt-3 w-80 bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-2xl border border-[var(--border-light)] shadow-2xl shadow-black/50 overflow-hidden">
              <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
                <h3 className="font-semibold text-white">Notifications</h3>
                <span className="badge badge-primary text-[10px]">3 New</span>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-4 hover:bg-[var(--surface-light)] transition-colors cursor-pointer border-b border-[var(--border)] last:border-b-0">
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 ${
                        notif.type === 'success' ? 'bg-emerald-500' : 
                        notif.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm text-white font-medium">{notif.title}</p>
                        <p className="text-xs text-[var(--text-muted)]">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-[var(--border)]">
                <button className="w-full text-center text-sm text-emerald-400 hover:text-emerald-300 font-medium transition-colors">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 cursor-pointer p-1.5 pr-4 bg-[var(--surface-light)] rounded-full transition-all duration-300 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/30"
          >
            <div className="relative">
              <img 
                src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'} 
                alt={user?.name} 
                className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-500/50 ring-offset-2 ring-offset-[#0f172a]"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-[#0f172a]" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-white leading-tight">
                {user?.name || 'Admin'}
              </p>
              <p className="text-[10px] text-emerald-400 capitalize">
                {user?.role?.replace('_', ' ') || 'Super Admin'}
              </p>
            </div>
            <ChevronDown 
              size={16} 
              className={`text-[var(--text-muted)] transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`}
            />
          </button>

          {showDropdown && (
            <div className="absolute top-full right-0 mt-3 w-56 bg-gradient-to-b from-[#1e293b] to-[#0f172a] rounded-2xl border border-[var(--border-light)] shadow-2xl shadow-black/50 overflow-hidden">
              {/* User Info */}
              <div className="p-4 border-b border-[var(--border)] bg-emerald-500/5">
                <div className="flex items-center gap-3">
                  <img 
                    src={user?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'} 
                    alt={user?.name} 
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/30"
                  />
                  <div>
                    <p className="font-semibold text-white">{user?.name || 'Admin'}</p>
                    <p className="text-xs text-[var(--text-muted)]">{user?.email}</p>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2">
                <button 
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-[var(--text-secondary)] rounded-xl hover:bg-[var(--surface-light)] hover:text-white transition-all duration-200"
                  onClick={() => { navigate('/profile'); setShowDropdown(false); }}
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <User size={16} className="text-blue-400" />
                  </div>
                  <span>My Profile</span>
                </button>
                <button 
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-[var(--text-secondary)] rounded-xl hover:bg-[var(--surface-light)] hover:text-white transition-all duration-200"
                  onClick={() => { navigate('/settings'); setShowDropdown(false); }}
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <Settings size={16} className="text-emerald-400" />
                  </div>
                  <span>Settings</span>
                </button>
              </div>
              
              {/* Logout */}
              <div className="p-2 border-t border-[var(--border)]">
                <button 
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-400 rounded-xl hover:bg-red-500/10 transition-all duration-200"
                  onClick={handleLogout}
                >
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <LogOut size={16} className="text-red-400" />
                  </div>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
