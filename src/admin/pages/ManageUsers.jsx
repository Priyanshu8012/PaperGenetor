import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X, 
  Eye,
  EyeOff,
  Check,
  Mail,
  Phone,
  User,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ManageUsers = () => {
  const { getUsersForAdmin, createUser, updateUser, deleteUser } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const users = getUsersForAdmin();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    status: 'active'
  });

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (user = null) => {
    setError('');
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        email: user.email,
        password: '',
        phone: user.phone || '',
        status: user.status
      });
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        status: 'active'
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setShowPassword(false);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (editingUser) {
      const updateData = { ...formData };
      if (!updateData.password) delete updateData.password;
      updateUser(editingUser.id, updateData);
      handleCloseModal();
    } else {
      const result = createUser(formData);
      if (result.success) {
        handleCloseModal();
      } else {
        setError(result.error);
      }
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      deleteUser(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <GraduationCap size={32} className="text-emerald-400" />
            Manage Students
          </h1>
          <p className="text-[var(--text-muted)]">Add and manage students for your institute</p>
        </div>
        <button 
          className="btn btn-primary py-3 px-6"
          onClick={() => handleOpenModal()}
        >
          <Plus size={20} />
          Add New Student
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-box max-w-md">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* User Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <div key={user.id} className="card group hover:border-emerald-500/30 transition-all duration-300">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-lime-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-emerald-500/25">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-white mb-1 truncate group-hover:text-emerald-400 transition-colors">
                  {user.name}
                </h3>
                <p className="text-sm text-[var(--text-muted)] truncate flex items-center gap-1">
                  <Mail size={12} />
                  {user.email}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="action-btn edit" onClick={() => handleOpenModal(user)}>
                  <Edit2 size={16} />
                </button>
                <button className="action-btn delete" onClick={() => handleDelete(user.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Phone</span>
                <p className="text-sm font-medium text-white mt-1 flex items-center gap-1">
                  <Phone size={12} className="text-emerald-400" />
                  {user.phone || 'Not Set'}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Status</span>
                <div className="mt-1">
                  <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-error'}`}>
                    {user.status}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-[var(--border)]">
              <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Joined</span>
              <p className="text-sm font-medium text-white mt-1">{user.createdAt}</p>
            </div>
          </div>
        ))}
        
        {filteredUsers.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <GraduationCap size={32} className="text-emerald-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No Students Found</h3>
            <p className="text-[var(--text-muted)]">Add your first student to get started</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content max-w-[550px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title gradient-text-primary">
                {editingUser ? 'Edit Student' : 'Add New Student'}
              </h2>
              <button className="modal-close" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-5 text-sm">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="form-label flex items-center gap-2">
                    <User size={14} className="text-emerald-400" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Student name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="form-label flex items-center gap-2">
                    <Phone size={14} className="text-lime-400" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="form-label flex items-center gap-2">
                  <Mail size={14} className="text-emerald-400" />
                  Email
                </label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="student@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="mt-5">
                <label className="form-label">
                  Password {editingUser && <span className="text-[var(--text-muted)] font-normal">(leave blank to keep current)</span>}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input pr-12"
                    placeholder="Password for student login"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required={!editingUser}
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-emerald-400 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <label className="form-label">Status</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    className={`flex-1 py-3 px-5 rounded-xl border-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                      formData.status === 'active' 
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                        : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-emerald-500'
                    }`}
                    onClick={() => setFormData({ ...formData, status: 'active' })}
                  >
                    {formData.status === 'active' && <Check size={16} />}
                    Active
                  </button>
                  <button
                    type="button"
                    className={`flex-1 py-3 px-5 rounded-xl border-2 text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                      formData.status === 'inactive' 
                        ? 'border-red-500 bg-red-500/10 text-red-400' 
                        : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-red-500'
                    }`}
                    onClick={() => setFormData({ ...formData, status: 'inactive' })}
                  >
                    {formData.status === 'inactive' && <Check size={16} />}
                    Inactive
                  </button>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingUser ? 'Update Student' : 'Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;

