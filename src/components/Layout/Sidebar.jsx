import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  UserCog,
  FileText,
  BookOpen,
  FolderTree,
  GraduationCap,
  ClipboardList,
  Settings,
  HelpCircle,
  Shield,
  X,
  PlayCircle,
  Zap,
  Sparkles
} from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'emerald' },
    { path: '/administrators', icon: UserCog, label: 'Administrators', color: 'lime' },
    { path: '/students', icon: GraduationCap, label: 'Students', color: 'pink' },
    { path: '/paper-generator', icon: FileText, label: 'Paper Generator', color: 'emerald' },
    { path: '/question-bank', icon: BookOpen, label: 'Question Bank', color: 'lime' },
    { path: '/subjects', icon: FolderTree, label: 'Subjects & Chapters', color: 'pink' },
    { path: '/tests', icon: ClipboardList, label: 'Tests', color: 'emerald' },
    { path: '/take-test', icon: PlayCircle, label: 'Take Test (Demo)', color: 'lime' },
    { path: '/access-control', icon: Shield, label: 'Access Control', color: 'pink' },
    { path: '/settings', icon: Settings, label: 'Settings', color: 'emerald' },
    { path: '/help', icon: HelpCircle, label: 'Help & FAQ', color: 'lime' },
  ];

  const getColorClasses = (color, isActive) => {
    if (!isActive) return 'text-[var(--text-secondary)]';
    switch (color) {
      case 'emerald': return 'text-emerald-400';
      case 'lime': return 'text-lime-400';
      case 'pink': return 'text-pink-400';
      default: return 'text-emerald-400';
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}
      
      <aside 
        className={`
          w-[280px] h-[calc(100vh-70px)] fixed left-0 top-[70px] z-50 
          overflow-y-auto overflow-x-hidden
          bg-gradient-to-b from-[#0f172a]/95 via-[#0f172a]/98 to-[#020617]/95
          backdrop-blur-xl
          border-r border-[var(--border-light)]
          transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
        style={{
          boxShadow: isOpen ? '10px 0 40px rgba(0, 0, 0, 0.5)' : 'none'
        }}
      >
        {/* Ambient Glow */}
        <div className="absolute top-20 -left-20 w-40 h-40 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-40 -left-10 w-32 h-32 bg-lime-500/15 rounded-full blur-[60px] pointer-events-none" />
        
        {/* Mobile close button */}
        <button 
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 p-2.5 rounded-xl bg-[var(--surface-light)] text-[var(--text-muted)] hover:bg-red-500/20 hover:text-red-400 transition-all duration-300"
        >
          <X size={20} />
        </button>

        {/* Logo Section */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <Zap size={22} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold gradient-text-primary">PrepMaster</h2>
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1.5 px-4 pb-24 relative z-10">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] px-3 mb-2 mt-2 flex items-center gap-2">
            <Sparkles size={12} className="text-emerald-500" />
            Navigation
          </div>
          
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center gap-3.5 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300
                ${isActive 
                  ? 'bg-gradient-to-r from-emerald-500/15 to-lime-500/10 text-white' 
                  : 'text-[var(--text-secondary)] hover:text-white hover:bg-[var(--surface-light)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-emerald-400 to-lime-400 rounded-r-full shadow-lg shadow-emerald-500/50" />
                  )}
                  
                  {/* Icon Container */}
                  <div className={`
                    w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300
                    ${isActive 
                      ? 'bg-gradient-to-br from-emerald-500/30 to-lime-500/20 shadow-lg shadow-emerald-500/20' 
                      : 'bg-[var(--surface-light)] group-hover:bg-emerald-500/20'
                    }
                  `}>
                    <item.icon 
                      size={18} 
                      className={`transition-colors duration-300 ${getColorClasses(item.color, isActive)}`} 
                    />
                  </div>
                  
                  <span className="flex-1">{item.label}</span>
                  
                  {/* Hover Glow */}
                  {isActive && (
                    <div className="absolute right-4 w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/50" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[var(--border)] bg-gradient-to-t from-[#020617] to-transparent">
          <div className="flex items-center justify-between px-2">
            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)]">PrepMaster</p>
              <p className="text-[10px] text-[var(--text-muted)]">Version 2.0.0</p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-400 font-medium">Online</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
