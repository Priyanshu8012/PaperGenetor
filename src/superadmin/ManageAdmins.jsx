import { useState } from 'react';
import { 
  Plus, Search, Edit2, Trash2, X, Shield, Eye, EyeOff, Check, 
  UserPlus, CheckCircle, XCircle, Clock, Users, Mail, Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ManageAdmins = () => {
  const { admins, createAdmin, updateAdmin, deleteAdmin, approveAdmin, getUsersByAdmin } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    permissions: [],
    status: 'active'
  });

  const allPermissions = [
    { id: 'users', label: 'User Management' },
    { id: 'tests', label: 'Test Management' },
    { id: 'questions', label: 'Question Bank' },
    { id: 'papers', label: 'Paper Generation' },
    { id: 'reports', label: 'Reports & Analytics' },
    { id: 'settings', label: 'Settings' },
  ];

  const filteredAdmins = admins.filter(admin => {
    const matchesSearch = admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admin.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || admin.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleOpenModal = (admin = null) => {
    if (admin) {
      setEditingAdmin(admin);
      setFormData({
        name: admin.name,
        email: admin.email,
        password: '',
        permissions: admin.permissions || [],
        status: admin.status
      });
    } else {
      setEditingAdmin(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        permissions: [],
        status: 'active'
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingAdmin(null);
    setShowPassword(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingAdmin) {
      updateAdmin(editingAdmin.id, formData);
    } else {
      createAdmin(formData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this administrator? All users created by this admin will also be deleted.')) {
      deleteAdmin(id);
    }
  };

  const handleApprove = (id) => {
    approveAdmin(id);
  };

  const togglePermission = (permId) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permId)
        ? prev.permissions.filter(p => p !== permId)
        : [...prev.permissions, permId]
    }));
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Users size={32} className="text-amber-400" />
            Manage Administrators
          </h1>
          <p className="text-[var(--text-muted)]">Create and manage admin accounts with custom permissions</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <UserPlus size={20} />
          Add New Admin
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="search-box flex-1 max-w-md">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search administrators..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          {['all', 'active', 'pending', 'inactive'].map((status) => (
            <button
              key={status}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filterStatus === status
                  ? 'bg-amber-500 text-white'
                  : 'bg-[var(--surface-light)] text-[var(--text-secondary)] hover:bg-amber-500/20 hover:text-amber-400'
              }`}
              onClick={() => setFilterStatus(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Admin Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAdmins.map((admin) => {
          const userCount = getUsersByAdmin(admin.id).length;
          return (
            <div key={admin.id} className="card hover:border-amber-500/30 transition-all duration-300 group">
              {/* Status Banner */}
              {admin.status === 'pending' && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-yellow-500" />
              )}
              
              <div className="flex items-start gap-4 mb-5">
                <img 
                  src={admin.avatar} 
                  alt={admin.name} 
                  className="w-14 h-14 rounded-xl object-cover ring-2 ring-amber-500/30"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-white mb-1 truncate group-hover:text-amber-400 transition-colors">{admin.name}</h3>
                  <p className="text-sm text-[var(--text-muted)] truncate">{admin.email}</p>
                </div>
                <div className="flex gap-2">
                  {admin.status === 'pending' && (
                    <button 
                      className="action-btn add" 
                      onClick={() => handleApprove(admin.id)}
                      title="Approve Admin"
                    >
                      <CheckCircle size={16} />
                    </button>
                  )}
                  <button className="action-btn edit" onClick={() => handleOpenModal(admin)}>
                    <Edit2 size={16} />
                  </button>
                  <button className="action-btn delete" onClick={() => handleDelete(admin.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pb-4 border-b border-[var(--border)] mb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Status</span>
                  <div className="mt-1">
                    <span className={`badge ${
                      admin.status === 'active' ? 'badge-success' : 
                      admin.status === 'pending' ? 'badge-warning' : 'badge-error'
                    }`}>
                      {admin.status}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Users</span>
                  <p className="text-lg font-bold text-white mt-1">{userCount}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Created</span>
                  <p className="text-sm font-medium text-white mt-1">{new Date(admin.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold block mb-2.5">Permissions</span>
                <div className="flex flex-wrap gap-2">
                  {admin.permissions?.map((perm, index) => (
                    <span key={index} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 text-amber-400 text-xs font-medium rounded-full border border-amber-500/20">
                      <Shield size={12} />
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredAdmins.length === 0 && (
        <div className="text-center py-16">
          <Users size={48} className="mx-auto text-[var(--text-muted)] mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No administrators found</h3>
          <p className="text-[var(--text-muted)]">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content max-w-[700px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingAdmin ? 'Edit Administrator' : 'Add New Administrator'}
              </h2>
              <button className="modal-close" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="form-label flex items-center gap-2">
                    <Users size={14} className="text-amber-400" />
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
                    <Mail size={14} className="text-amber-400" />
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
              </div>

              <div className="mt-5">
                <label className="form-label flex items-center gap-2">
                  <Lock size={14} className="text-orange-400" />
                  Password {editingAdmin && <span className="text-[var(--text-muted)] font-normal">(leave blank to keep current)</span>}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-input pr-12"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required={!editingAdmin}
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-amber-400 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="mt-5">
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
                          : 'border-[var(--border-light)] text-[var(--text-secondary)] hover:border-amber-500/50'
                      }`}
                      onClick={() => setFormData({ ...formData, status })}
                    >
                      {status === 'active' ? <CheckCircle size={16} className="inline mr-2" /> : <XCircle size={16} className="inline mr-2" />}
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <label className="form-label flex items-center gap-2">
                  <Shield size={14} className="text-amber-400" />
                  Access Permissions
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[var(--surface-dark)] rounded-xl border border-[var(--border)]">
                  {allPermissions.map((perm) => (
                    <label key={perm.id} className="flex items-center gap-3 cursor-pointer p-3 bg-[var(--surface-light)] rounded-lg hover:bg-amber-500/10 transition-colors">
                      <input
                        type="checkbox"
                        className="hidden"
                        checked={formData.permissions.includes(perm.id)}
                        onChange={() => togglePermission(perm.id)}
                      />
                      <span className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        formData.permissions.includes(perm.id) 
                          ? 'bg-amber-500 border-amber-500 text-white' 
                          : 'border-[var(--border-light)]'
                      }`}>
                        {formData.permissions.includes(perm.id) && <Check size={14} />}
                      </span>
                      <span className="text-sm text-white">{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn bg-gradient-to-r from-amber-500 to-orange-500 text-white">
                  {editingAdmin ? 'Update Administrator' : 'Create Administrator'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAdmins;

