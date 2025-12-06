import { useState } from 'react';
import { 
  Plus, Search, Edit2, Trash2, X, Eye, EyeOff, Check, 
  UserPlus, CheckCircle, XCircle, Users, Mail, Lock, User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ManageUsers = () => {
  const { user, getUsersByAdmin, createUser, updateUser, deleteUser } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  const myUsers = getUsersByAdmin(user?.id);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    status: 'active'
  });

  const filteredUsers = myUsers.filter(usr => {
    const matchesSearch = usr.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         usr.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || usr.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleOpenModal = (usr = null) => {
    if (usr) {
      setEditingUser(usr);
      setFormData({
        name: usr.name,
        email: usr.email,
        password: '',
        status: usr.status
      });
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        status: 'active'
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setShowPassword(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingUser) {
      const updateData = { ...formData };
      if (!updateData.password) delete updateData.password;
      updateUser(editingUser.id, updateData);
    } else {
      createUser(formData, user.id);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Users size={32} className="text-emerald-400" />
            Manage Users
          </h1>
          <p className="text-[var(--text-muted)]">Create and manage user accounts for your institute</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <UserPlus size={20} />
          Add New User
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="search-box flex-1 max-w-md">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          {['all', 'active', 'inactive'].map((status) => (
            <button
              key={status}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filterStatus === status
                  ? 'bg-emerald-500 text-white'
                  : 'bg-[var(--surface-light)] text-[var(--text-secondary)] hover:bg-emerald-500/20 hover:text-emerald-400'
              }`}
              onClick={() => setFilterStatus(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUsers.map((usr) => (
          <div key={usr.id} className="card hover:border-emerald-500/30 transition-all duration-300 group">
            <div className="flex items-start gap-4 mb-5">
              <img 
                src={usr.avatar} 
                alt={usr.name} 
                className="w-14 h-14 rounded-xl object-cover ring-2 ring-emerald-500/30"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-white mb-1 truncate group-hover:text-emerald-400 transition-colors">{usr.name}</h3>
                <p className="text-sm text-[var(--text-muted)] truncate">{usr.email}</p>
              </div>
              <div className="flex gap-2">
                <button className="action-btn edit" onClick={() => handleOpenModal(usr)}>
                  <Edit2 size={16} />
                </button>
                <button className="action-btn delete" onClick={() => handleDelete(usr.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[var(--border)]">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Status</span>
                <div className="mt-1">
                  <span className={`badge ${usr.status === 'active' ? 'badge-success' : 'badge-error'}`}>
                    {usr.status}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Joined</span>
                <p className="text-sm font-medium text-white mt-1">
                  {new Date(usr.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-16">
          <Users size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No users found</h3>
          <p className="text-[var(--text-muted)] mb-4">
            {myUsers.length === 0 ? 'Create your first user to get started' : 'Try adjusting your search criteria'}
          </p>
          {myUsers.length === 0 && (
            <button className="btn btn-primary" onClick={() => handleOpenModal()}>
              <UserPlus size={20} />
              Create First User
            </button>
          )}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content max-w-[500px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingUser ? 'Edit User' : 'Add New User'}
              </h2>
              <button className="modal-close" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-5">
                <div>
                  <label className="form-label flex items-center gap-2">
                    <User size={14} className="text-emerald-400" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                
                <div>
                  <label className="form-label flex items-center gap-2">
                    <Mail size={14} className="text-lime-400" />
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="form-label flex items-center gap-2">
                    <Lock size={14} className="text-teal-400" />
                    Password {editingUser && <span className="text-[var(--text-muted)] font-normal">(leave blank to keep current)</span>}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="form-input pr-12"
                      placeholder="Enter password"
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

                <div>
                  <label className="form-label">Status</label>
                  <div className="flex gap-3">
                    {['active', 'inactive'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        className={`flex-1 py-3 px-5 rounded-xl border-2 text-sm font-medium transition-all ${
                          formData.status === status 
                            ? status === 'active' 
                              ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' 
                              : 'border-red-500 bg-red-500/10 text-red-400'
                            : 'border-[var(--border-light)] text-[var(--text-secondary)] hover:border-emerald-500/50'
                        }`}
                        onClick={() => setFormData({ ...formData, status })}
                      >
                        {status === 'active' ? <CheckCircle size={16} className="inline mr-2" /> : <XCircle size={16} className="inline mr-2" />}
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingUser ? 'Update User' : 'Create User'}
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

