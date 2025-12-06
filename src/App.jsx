import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Super Admin
import SuperAdminLogin from './superadmin/pages/SuperAdminLogin';
import SuperAdminDashboard from './superadmin/pages/SuperAdminDashboard';
import ManageAdmins from './superadmin/pages/ManageAdmins';
import SuperAdminLayout from './superadmin/components/SuperAdminLayout';

// Admin
import AdminLogin from './admin/pages/AdminLogin';
import AdminSignup from './admin/pages/AdminSignup';
import AdminDashboard from './admin/pages/AdminDashboard';
import ManageUsers from './admin/pages/ManageUsers';
import AdminLayout from './admin/components/AdminLayout';

// User
import UserLogin from './user/pages/UserLogin';
import UserDashboard from './user/pages/UserDashboard';
import UserLayout from './user/components/UserLayout';

import './index.css';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    // Redirect to appropriate login based on role
    if (allowedRole === 'superadmin') return <Navigate to="/superadmin/login" replace />;
    if (allowedRole === 'admin') return <Navigate to="/admin/login" replace />;
    if (allowedRole === 'user') return <Navigate to="/user/login" replace />;
    return <Navigate to="/" replace />;
  }
  
  if (currentUser.role !== allowedRole) {
    // Redirect to their appropriate dashboard
    if (currentUser.role === 'superadmin') return <Navigate to="/superadmin/dashboard" replace />;
    if (currentUser.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (currentUser.role === 'user') return <Navigate to="/user/dashboard" replace />;
  }
  
  return children;
};

// Public Route - redirects if already logged in
const PublicRoute = ({ children, redirectTo }) => {
  const { currentUser } = useAuth();
  
  if (currentUser) {
    if (currentUser.role === 'superadmin') return <Navigate to="/superadmin/dashboard" replace />;
    if (currentUser.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (currentUser.role === 'user') return <Navigate to="/user/dashboard" replace />;
  }
  
  return children;
};

// Home Page - Role Selection
const HomePage = () => {
  const { currentUser } = useAuth();
  
  // If logged in, redirect to appropriate dashboard
  if (currentUser) {
    if (currentUser.role === 'superadmin') return <Navigate to="/superadmin/dashboard" replace />;
    if (currentUser.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (currentUser.role === 'user') return <Navigate to="/user/dashboard" replace />;
  }
  
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(168,85,247,0.1)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.08)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(244,114,182,0.08)_0%,_transparent_50%)]" />
        
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>
      
      <div className="relative z-10 text-center px-4">
        <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-purple-500 via-emerald-500 to-pink-500 flex items-center justify-center shadow-2xl animate-pulse">
          <span className="text-4xl font-bold text-white">P</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Prep<span className="gradient-text">Master</span>
        </h1>
        <p className="text-[var(--text-muted)] text-lg mb-12 max-w-md mx-auto">
          Coaching Institute Management System
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {/* Super Admin */}
          <a 
            href="/superadmin/login"
            className="group p-6 rounded-2xl bg-gradient-to-b from-[#1e293b]/80 to-[#0f172a]/80 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform">
              <span className="text-2xl">👑</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Super Admin</h3>
            <p className="text-sm text-[var(--text-muted)]">Master Control Panel</p>
          </a>
          
          {/* Admin */}
          <a 
            href="/admin/login"
            className="group p-6 rounded-2xl bg-gradient-to-b from-[#1e293b]/80 to-[#0f172a]/80 border border-emerald-500/20 hover:border-emerald-500/50 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🏫</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Admin</h3>
            <p className="text-sm text-[var(--text-muted)]">Institute Management</p>
          </a>
          
          {/* Student */}
          <a 
            href="/user/login"
            className="group p-6 rounded-2xl bg-gradient-to-b from-[#1e293b]/80 to-[#0f172a]/80 border border-pink-500/20 hover:border-pink-500/50 transition-all duration-300 hover:-translate-y-2"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-500/25 group-hover:scale-110 transition-transform">
              <span className="text-2xl">🎓</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Student</h3>
            <p className="text-sm text-[var(--text-muted)]">Learning Portal</p>
          </a>
        </div>
        
        <p className="mt-12 text-xs text-[var(--text-muted)]">
          © 2025 PrepMaster. All rights reserved.
        </p>
      </div>
    </div>
  );
};

function AppRoutes() {
  return (
    <Routes>
      {/* Home - Role Selection */}
      <Route path="/" element={<HomePage />} />
      
      {/* Super Admin Routes */}
      <Route path="/superadmin/login" element={
        <PublicRoute>
          <SuperAdminLogin />
        </PublicRoute>
      } />
      <Route path="/superadmin" element={
        <ProtectedRoute allowedRole="superadmin">
          <SuperAdminLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/superadmin/dashboard" replace />} />
        <Route path="dashboard" element={<SuperAdminDashboard />} />
        <Route path="admins" element={<ManageAdmins />} />
        <Route path="settings" element={<div className="text-white text-center py-20">Settings Page Coming Soon</div>} />
      </Route>
      
      {/* Admin Routes */}
      <Route path="/admin/login" element={
        <PublicRoute>
          <AdminLogin />
        </PublicRoute>
      } />
      <Route path="/admin/signup" element={
        <PublicRoute>
          <AdminSignup />
        </PublicRoute>
      } />
      <Route path="/admin" element={
        <ProtectedRoute allowedRole="admin">
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="tests" element={<div className="text-white text-center py-20">Tests Page Coming Soon</div>} />
        <Route path="questions" element={<div className="text-white text-center py-20">Questions Page Coming Soon</div>} />
        <Route path="settings" element={<div className="text-white text-center py-20">Settings Page Coming Soon</div>} />
      </Route>
      
      {/* User Routes */}
      <Route path="/user/login" element={
        <PublicRoute>
          <UserLogin />
        </PublicRoute>
      } />
      <Route path="/user" element={
        <ProtectedRoute allowedRole="user">
          <UserLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/user/dashboard" replace />} />
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="tests" element={<div className="text-white text-center py-20">Tests Page Coming Soon</div>} />
        <Route path="results" element={<div className="text-white text-center py-20">Results Page Coming Soon</div>} />
        <Route path="study" element={<div className="text-white text-center py-20">Study Material Coming Soon</div>} />
        <Route path="settings" element={<div className="text-white text-center py-20">Settings Page Coming Soon</div>} />
      </Route>
      
      {/* Catch all - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
