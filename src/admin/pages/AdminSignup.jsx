import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Shield, ArrowRight, Lock, Mail, Building2, User, Phone, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminSignup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    instituteName: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { adminSignup } = useAuth();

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
    
    const result = adminSignup({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      instituteName: formData.instituteName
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
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.15)_0%,_transparent_50%)]" />
        </div>
        
        <div className="relative z-10 w-full max-w-md mx-4 text-center">
          <div className="bg-gradient-to-b from-[#0f172a] to-[#020617] rounded-3xl border border-emerald-500/30 p-8">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle size={40} className="text-emerald-400" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">Registration Successful!</h1>
            <p className="text-[var(--text-muted)] mb-6">
              Your admin account has been created and is pending approval from the Super Admin. You'll be notified once approved.
            </p>
            <Link to="/admin/login" className="btn btn-primary w-full">
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#020617] py-8">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(16,185,129,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(132,204,22,0.1)_0%,_transparent_50%)]" />
        
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(16, 185, 129, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>
      
      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-[500px] mx-4">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-lime-500 to-emerald-500 rounded-3xl blur-xl opacity-20" />
        
        <div className="relative bg-gradient-to-b from-[#0f172a]/95 to-[#020617]/95 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-lime-500 to-emerald-500" />
          
          {/* Header */}
          <div className="p-6 pb-4 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Building2 size={32} className="text-white" />
            </div>
            
            <h1 className="text-2xl font-bold gradient-text-primary mb-1">Create Admin Account</h1>
            <p className="text-[var(--text-muted)] text-sm">Register your institute</p>
          </div>
          
          {/* Body */}
          <div className="px-6 pb-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-5 text-sm text-center flex items-center justify-center gap-2">
                <Shield size={16} />
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label flex items-center gap-2 text-xs">
                    <User size={12} className="text-emerald-400" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-input py-3"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="form-label flex items-center gap-2 text-xs">
                    <Phone size={12} className="text-lime-400" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    className="form-input py-3"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="form-label flex items-center gap-2 text-xs">
                  <Mail size={12} className="text-emerald-400" />
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-input py-3"
                  placeholder="admin@institute.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              
              <div>
                <label className="form-label flex items-center gap-2 text-xs">
                  <Building2 size={12} className="text-lime-400" />
                  Institute Name
                </label>
                <input
                  type="text"
                  className="form-input py-3"
                  placeholder="Your coaching institute name"
                  value={formData.instituteName}
                  onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label flex items-center gap-2 text-xs">
                    <Lock size={12} className="text-emerald-400" />
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-input py-3 pr-12"
                      placeholder="Min 6 characters"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-emerald-400"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="form-label flex items-center gap-2 text-xs">
                    <Lock size={12} className="text-lime-400" />
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    className="form-input py-3"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                  />
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-full py-3.5 text-base font-bold mt-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating Account...
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Create Account
                    <ArrowRight size={18} />
                  </span>
                )}
              </button>
            </form>
            
            <div className="mt-5 text-center">
              <Link to="/admin/login" className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">
                Already have an account? Sign In →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSignup;

