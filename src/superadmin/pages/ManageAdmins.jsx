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
  Building2,
  Mail,
  Phone,
  UserCheck,
  Shield
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ManageAdmins = () => {
  const { getAdmins, createAdmin, updateAdmin, deleteAdmin, dataStore } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const admins = getAdmins();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    instituteName: '',
    status: 'active'
  });

  const filteredAdmins = admins.filter(admin => 
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (admin.instituteName && admin.instituteName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleOpenModal = (admin = null) => {
    if (admin) {
      setEditingAdmin(admin);
      setFormData({
        name: admin.name,
        email: admin.email,
        password: '',
        phone: admin.phone || '',
        instituteName: admin.instituteName || '',
        status: admin.status
      });
    } else {
      setEditingAdmin(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        phone: '',
        instituteName: '',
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
      const updateData = { ...formData };
      if (!updateData.password) delete updateData.password;
      updateAdmin(editingAdmin.id, updateData);
    } else {
      createAdmin(formData);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure? This will also delete all users under this admin.')) {
      deleteAdmin(id);
    }
  };

  const getUserCount = (adminId) => {
    return dataStore.users.filter(u => u.adminId === adminId).length;
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <UserCheck size={32} className="text-purple-400" />
            Manage Admins
          </h1>
          <p className="text-[var(--text-muted)]">Create and manage admin accounts for your institutes</p>
        </div>
        <button 
          className="btn py-3 px-6" 
          style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}
          onClick={() => handleOpenModal()}
        >
          <Plus size={20} />
          Add New Admin
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-box max-w-md">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by name, email or institute..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Admin Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAdmins.map((admin) => (
          <div key={admin.id} className="card group hover:border-purple-500/30 transition-all duration-300">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-purple-500/25">
                {admin.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-semibold text-white mb-1 truncate group-hover:text-purple-400 transition-colors">
                  {admin.name}
                </h3>
                <p className="text-sm text-[var(--text-muted)] truncate flex items-center gap-1">
                  <Mail size={12} />
                  {admin.email}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="action-btn edit" onClick={() => handleOpenModal(admin)}>
                  <Edit2 size={16} />
                </button>
                <button className="action-btn delete" onClick={() => handleDelete(admin.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[var(--border)] mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Institute</span>
                <p className="text-sm font-medium text-white mt-1 truncate flex items-center gap-1">
                  <Building2 size={12} className="text-purple-400" />
                  {admin.instituteName || 'Not Set'}
                </p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Status</span>
                <div className="mt-1">
                  <span className={`badge ${admin.status === 'active' ? 'badge-success' : admin.status === 'pending' ? 'badge-warning' : 'badge-error'}`}>
                    {admin.status}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Users</span>
                <p className="text-lg font-bold text-purple-400 mt-1">{getUserCount(admin.id)}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[var(--text-muted)] font-semibold">Created</span>
                <p className="text-sm font-medium text-white mt-1">{admin.createdAt}</p>
              </div>
            </div>
          </div>
        ))}
        
        {filteredAdmins.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-500/10 flex items-center justify-center">
              <UserCheck size={32} className="text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">No Admins Found</h3>
            <p className="text-[var(--text-muted)]">Create your first admin to get started</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content max-w-[600px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title" style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {editingAdmin ? 'Edit Admin' : 'Create New Admin'}
              </h2>
              <button className="modal-close" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="form-label">Full Name</label>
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
                  <label className="form-label">Email</label>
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                <div>
                  <label className="form-label">
                    Password {editingAdmin && <span className="text-[var(--text-muted)] font-normal">(leave blank to keep)</span>}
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
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-purple-400 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label className="form-label">Institute Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter institute name"
                  value={formData.instituteName}
                  onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
                />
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
                      formData.status === 'pending' 
                        ? 'border-amber-500 bg-amber-500/10 text-amber-400' 
                        : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-amber-500'
                    }`}
                    onClick={() => setFormData({ ...formData, status: 'pending' })}
                  >
                    {formData.status === 'pending' && <Check size={16} />}
                    Pending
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
                <button 
                  type="submit" 
                  className="btn text-white"
                  style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899)' }}
                >
                  {editingAdmin ? 'Update Admin' : 'Create Admin'}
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

