import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Shield, ArrowRight, Lock, Mail, User, UserCog, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { signupAdmin } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const result = signupAdmin({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      permissions: ['users', 'tests', 'questions']
    });
    
    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.error);
    }
    setIsLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#020617]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.15)_0%,_transparent_50%)]" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blur-[120px] animate-pulse" />
        </div>
        
        <div className="relative z-10 w-full max-w-[440px] mx-4">
          <div className="relative bg-gradient-to-b from-[#0f172a]/95 to-[#020617]/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden p-8 text-center">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-lime-500 to-teal-500" />
            
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <CheckCircle size={40} className="text-white" />
            </div>
            
            <h1 className="text-2xl font-bold text-white mb-3">Registration Successful!</h1>
            <p className="text-[var(--text-muted)] mb-6">
              Your account has been created and is pending approval from the Super Admin. You will be notified once your account is activated.
            </p>
            
            <Link to="/admin/login" className="btn btn-primary w-full py-4">
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#020617] py-8">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(132,204,22,0.1)_0%,_transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-emerald-500/20 to-transparent blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-lime-500/15 to-transparent blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-[440px] mx-4">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-lime-500 to-teal-500 rounded-3xl blur-xl opacity-30 animate-pulse" />
        
        <div className="relative bg-gradient-to-b from-[#0f172a]/95 to-[#020617]/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-lime-500 to-teal-500" />
          
          {/* Header */}
          <div className="p-8 pb-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <UserCog size={32} className="text-white" />
            </div>
            
            <h1 className="text-2xl font-bold gradient-text-primary mb-2">
              Admin Registration
            </h1>
            <p className="text-[var(--text-muted)] text-sm">
              Create your admin account
            </p>
          </div>
          
          {/* Body */}
          <div className="px-8 pb-8">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3.5 rounded-xl mb-6 text-sm text-center flex items-center justify-center gap-2">
                <Shield size={16} />
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="form-label flex items-center gap-2">
                  <User size={14} className="text-emerald-400" />
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    className="form-input pl-12"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <User size={16} className="text-emerald-400" />
                  </div>
                </div>
              </div>
              
              <div>
                <label className="form-label flex items-center gap-2">
                  <Mail size={14} className="text-lime-400" />
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    className="form-input pl-12"
                    placeholder="admin@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-lime-500/10 flex items-center justify-center">
                    <Mail size={16} className="text-lime-400" />
                  </div>
                </div>
              </div>
              
              <div>
                <label className="form-label flex items-center gap-2">
                  <Lock size={14} className="text-teal-400" />
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input pl-12 pr-14"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center">
                    <Lock size={16} className="text-teal-400" />
                  </div>
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-emerald-400 p-1.5 rounded-lg hover:bg-emerald-500/10 transition-all"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="form-label flex items-center gap-2">
                  <Lock size={14} className="text-emerald-400" />
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input pl-12"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    <Lock size={16} className="text-emerald-400" />
                  </div>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-full py-4 text-base font-bold mt-6"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Create Account
                    <ArrowRight size={18} />
                  </span>
                )}
              </button>
            </form>

            <div className="mt-6 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <p className="text-xs text-amber-400 text-center">
                <Shield size={14} className="inline mr-2" />
                Your account will require Super Admin approval before you can login.
              </p>
            </div>

            <div className="mt-6 text-center">
              <Link to="/admin/login" className="text-sm text-[var(--text-muted)] hover:text-emerald-400 transition-colors">
                Already have an account? <span className="text-emerald-400 font-medium">Sign In</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSignup;

