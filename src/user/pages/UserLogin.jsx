import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Shield, ArrowRight, Lock, Mail, GraduationCap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const UserLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { userLogin } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const result = userLogin(email, password);
    if (result.success) {
      navigate('/user/dashboard');
    } else {
      setError(result.error);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#020617]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(244,114,182,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(251,113,133,0.1)_0%,_transparent_50%)]" />
        
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(244, 114, 182, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(244, 114, 182, 0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
        
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-pink-500/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-rose-500/15 blur-[150px] animate-pulse" />
      </div>
      
      {/* Login Card */}
      <div className="relative z-10 w-full max-w-[440px] mx-4">
        <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 rounded-3xl blur-xl opacity-30 animate-pulse" />
        
        <div className="relative bg-gradient-to-b from-[#0f172a]/95 to-[#020617]/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500" />
          
          {/* Header */}
          <div className="p-8 pb-6 text-center">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 animate-spin" style={{ animationDuration: '8s' }}>
                <div className="absolute inset-[3px] rounded-[14px] bg-[#0f172a]" />
              </div>
              <div className="absolute inset-2 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-500/40">
                <GraduationCap size={36} className="text-white" />
              </div>
            </div>
            
            <h1 className="text-3xl font-bold mb-2" style={{ background: 'linear-gradient(135deg, #f472b6, #fb7185)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Student Login
            </h1>
            <p className="text-[var(--text-muted)] text-sm">Access your learning portal</p>
          </div>
          
          {/* Body */}
          <div className="px-8 pb-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />
              <span className="text-[var(--text-muted)] text-xs font-medium px-3 uppercase tracking-wider">Sign In</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-rose-500/30 to-transparent" />
            </div>
            
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3.5 rounded-xl mb-6 text-sm text-center flex items-center justify-center gap-2">
                <Shield size={16} />
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="form-label flex items-center gap-2">
                  <Mail size={14} className="text-pink-400" />
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="student@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="form-label flex items-center gap-2">
                  <Lock size={14} className="text-rose-400" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input pr-14"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-pink-400 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-4 text-base font-bold rounded-xl text-white relative overflow-hidden group"
                style={{ background: 'linear-gradient(135deg, #f472b6, #fb7185)' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Sign In
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </button>
            </form>
            
            {/* Demo Credentials */}
            <div className="mt-8 p-5 bg-pink-500/10 rounded-2xl border border-pink-500/20">
              <div className="flex items-center justify-center gap-2 text-xs text-[var(--text-muted)] mb-3 font-medium">
                <Shield size={14} className="text-pink-400" />
                Demo Credentials
              </div>
              <div className="space-y-2 text-center">
                <code className="block font-mono text-sm text-pink-300">student@demo.com</code>
                <code className="block font-mono text-sm text-rose-300">student123</code>
              </div>
            </div>
            
            {/* Links */}
            <div className="mt-6 flex justify-center gap-4 pt-4 border-t border-[var(--border)]">
              <Link to="/admin/login" className="text-xs text-[var(--text-muted)] hover:text-emerald-400 transition-colors">
                Admin Login
              </Link>
              <Link to="/superadmin/login" className="text-xs text-[var(--text-muted)] hover:text-purple-400 transition-colors">
                Super Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;

