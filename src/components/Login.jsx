import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Sparkles, Zap, Shield, ArrowRight, Lock, Mail } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simulate loading
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Demo login - in production, this would be an API call
    if (email === 'admin@prepmaster.com' && password === 'admin123') {
      const userData = {
        id: 1,
        name: 'Super Admin',
        email: email,
        role: 'super_admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      };
      onLogin(userData);
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#020617]">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        {/* Gradient Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(132,204,22,0.1)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(244,114,182,0.05)_0%,_transparent_40%)]" />
        
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(16, 185, 129, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(16, 185, 129, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-lime-500/15 to-transparent blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-pink-500/10 to-transparent blur-[100px] animate-pulse" style={{ animationDelay: '0.5s' }} />
        
        {/* Floating Particles */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              background: i % 3 === 0 ? '#10b981' : i % 3 === 1 ? '#84cc16' : '#f472b6',
              opacity: 0.3 + Math.random() * 0.4,
              animation: `float ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      {/* Login Container */}
      <div className="relative z-10 w-full max-w-[440px] mx-4">
        {/* Glow Ring */}
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-lime-500 to-pink-500 rounded-3xl blur-xl opacity-30 animate-pulse" />
        
        {/* Main Card */}
        <div className="relative bg-gradient-to-b from-[#0f172a]/95 to-[#020617]/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
          {/* Top Gradient Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-lime-500 to-pink-500" />
          
          {/* Header */}
          <div className="p-8 pb-6 text-center">
            {/* Animated Logo */}
            <div className="relative w-20 h-20 mx-auto mb-6">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500 to-lime-500 animate-spin" style={{ animationDuration: '8s' }}>
                <div className="absolute inset-[3px] rounded-[14px] bg-[#0f172a]" />
              </div>
              {/* Inner Icon */}
              <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
                <Zap size={36} className="text-white" />
              </div>
              {/* Sparkle */}
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-lime-400 rounded-full flex items-center justify-center animate-bounce">
                <Sparkles size={14} className="text-[#0f172a]" />
              </div>
            </div>
            
            <h1 className="text-4xl font-bold gradient-text mb-2">
              PrepMaster
            </h1>
            <p className="text-[var(--text-muted)] text-sm">
              Coaching Institute Management System
            </p>
          </div>
          
          {/* Body */}
          <div className="px-8 pb-8">
            {/* Divider */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
              <span className="text-[var(--text-muted)] text-xs font-medium px-3 uppercase tracking-wider">Admin Login</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-lime-500/30 to-transparent" />
            </div>
            
            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3.5 rounded-xl mb-6 text-sm text-center flex items-center justify-center gap-2 animate-shake">
                <Shield size={16} />
                {error}
              </div>
            )}
            
            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="form-label flex items-center gap-2">
                  <Mail size={14} className="text-emerald-400" />
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    className="form-input pl-12"
                    placeholder="admin@prepmaster.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <Mail size={16} className="text-emerald-400" />
                  </div>
                </div>
              </div>
              
              {/* Password Field */}
              <div>
                <label className="form-label flex items-center gap-2">
                  <Lock size={14} className="text-lime-400" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input pl-12 pr-14"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-lime-500/10 flex items-center justify-center">
                    <Lock size={16} className="text-lime-400" />
                  </div>
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-emerald-400 p-1.5 rounded-lg hover:bg-emerald-500/10 transition-all duration-200"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              {/* Remember & Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-[var(--text-secondary)] group-hover:text-white transition-colors">Remember me</span>
                </label>
                <a href="#forgot" className="text-emerald-400 text-sm hover:text-emerald-300 transition-colors font-medium">
                  Forgot Password?
                </a>
              </div>
              
              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn btn-primary w-full py-4 text-base font-bold relative group overflow-hidden"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <>
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Sign In
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </>
                )}
              </button>
            </form>
            
            {/* Demo Credentials */}
            <div className="mt-8 p-5 bg-gradient-to-br from-emerald-500/10 to-lime-500/5 rounded-2xl border border-emerald-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full blur-2xl" />
              <div className="relative">
                <div className="flex items-center justify-center gap-2 text-xs text-[var(--text-muted)] mb-3 font-medium">
                  <Shield size={14} className="text-emerald-400" />
                  Demo Credentials
                </div>
                <div className="space-y-2 text-center">
                  <div className="flex items-center justify-center gap-3 bg-[#0f172a]/50 rounded-xl p-2.5">
                    <Mail size={14} className="text-emerald-400" />
                    <code className="font-mono text-sm text-emerald-300 tracking-wide">
                      admin@prepmaster.com
                    </code>
                  </div>
                  <div className="flex items-center justify-center gap-3 bg-[#0f172a]/50 rounded-xl p-2.5">
                    <Lock size={14} className="text-lime-400" />
                    <code className="font-mono text-sm text-lime-300 tracking-wide">
                      admin123
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="px-8 py-5 bg-[#0f172a]/50 border-t border-[var(--border)] text-center">
            <p className="text-xs text-[var(--text-muted)]">
              © 2024 <span className="text-emerald-400 font-medium">PrepMaster</span>. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Custom Keyframes */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Login;
