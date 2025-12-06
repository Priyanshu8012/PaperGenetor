import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X, 
  Shield,
  Eye,
  EyeOff,
  Check
} from 'lucide-react';

const Administrators = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [admins, setAdmins] = useState([
    {
      id: 1,
      name: 'Rajesh Sharma',
      email: 'rajesh@prepmaster.com',
      role: 'Admin',
      permissions: ['NEET', 'JEE', 'Questions', 'Students'],
      status: 'Active',
      createdAt: '2025-01-15',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 2,
      name: 'Priya Verma',
      email: 'priya@prepmaster.com',
      role: 'Content Manager',
      permissions: ['Questions', 'Subjects'],
      status: 'Active',
      createdAt: '2025-02-20',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
    },
    {
      id: 3,
      name: 'Amit Patel',
      email: 'amit@prepmaster.com',
      role: 'Test Manager',
      permissions: ['NEET', 'JEE', 'Tests'],
      status: 'Inactive',
      createdAt: '2025-03-10',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Admin',
    permissions: [],
    status: 'Active'
  });

  const allPermissions = [
    { id: 'neet', label: 'NEET Paper Generation' },
    { id: 'jee', label: 'JEE Paper Generation' },
    { id: 'questions', label: 'Question Bank' },
    { id: 'students', label: 'Student Management' },
    { id: 'subjects', label: 'Subjects & Chapters' },
    { id: 'tests', label: 'Test Management' },
    { id: 'reports', label: 'Reports & Analytics' },
    { id: 'settings', label: 'System Settings' },
  ];

  const roles = ['Admin', 'Content Manager', 'Test Manager', 'View Only'];

  const filteredAdmins = admins.filter(admin => 
    admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (admin = null) => {
    if (admin) {
      setEditingAdmin(admin);
      setFormData({
        name: admin.name,
        email: admin.email,
        password: '',
        role: admin.role,
        permissions: admin.permissions,
        status: admin.status
      });
    } else {
      setEditingAdmin(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'Admin',
        permissions: [],
        status: 'Active'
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
      setAdmins(admins.map(admin => 
        admin.id === editingAdmin.id 
          ? { ...admin, ...formData, avatar: admin.avatar }
          : admin
      ));
    } else {
      const newAdmin = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=6b4c3a&color=fff`
      };
      setAdmins([...admins, newAdmin]);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this administrator?')) {
      setAdmins(admins.filter(admin => admin.id !== id));
    }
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
          <h1 className="text-3xl text-primary-dark mb-2">Administrators</h1>
          <p className="text-[#8b7b6b]">Manage admin accounts and their access permissions</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          <Plus size={20} />
          Add Administrator
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-box max-w-md">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search administrators..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Admin Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAdmins.map((admin) => (
          <div key={admin.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start gap-4 mb-5">
              <img src={admin.avatar} alt={admin.name} className="w-14 h-14 rounded-full object-cover border-[3px] border-primary-accent" />
              <div className="flex-1 min-w-0">
                <h3 className="font-poppins text-base font-semibold text-primary-dark mb-1 truncate">{admin.name}</h3>
                <p className="text-sm text-[#8b7b6b] truncate">{admin.email}</p>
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
            
            <div className="grid grid-cols-3 gap-4 pb-4 border-b border-[#d4c4b4] mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[#8b7b6b] font-semibold">Role</span>
                <p className="text-sm font-medium text-primary-dark mt-1">{admin.role}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[#8b7b6b] font-semibold">Status</span>
                <div className="mt-1">
                  <span className={`badge ${admin.status === 'Active' ? 'badge-success' : 'badge-error'}`}>
                    {admin.status}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wide text-[#8b7b6b] font-semibold">Created</span>
                <p className="text-sm font-medium text-primary-dark mt-1">{admin.createdAt}</p>
              </div>
            </div>
            
            <div>
              <span className="text-[10px] uppercase tracking-wide text-[#8b7b6b] font-semibold block mb-2.5">Permissions</span>
              <div className="flex flex-wrap gap-2">
                {admin.permissions.map((perm, index) => (
                  <span key={index} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-medium/10 text-primary-medium text-xs font-medium rounded-full">
                    <Shield size={12} />
                    {perm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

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
                    Password {editingAdmin && <span className="text-[#8b7b6b] font-normal">(leave blank to keep current)</span>}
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
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8b7b6b] hover:text-primary-medium transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="form-label">Role</label>
                  <select
                    className="form-select"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label className="form-label">Status</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    className={`flex-1 py-3 px-5 rounded-xl border-2 text-sm font-medium transition-all ${
                      formData.status === 'Active' 
                        ? 'border-green-500 bg-green-500/10 text-green-600' 
                        : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-green-500'
                    }`}
                    onClick={() => setFormData({ ...formData, status: 'Active' })}
                  >
                    Active
                  </button>
                  <button
                    type="button"
                    className={`flex-1 py-3 px-5 rounded-xl border-2 text-sm font-medium transition-all ${
                      formData.status === 'Inactive' 
                        ? 'border-red-500 bg-red-500/10 text-red-600' 
                        : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-red-500'
                    }`}
                    onClick={() => setFormData({ ...formData, status: 'Inactive' })}
                  >
                    Inactive
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <label className="form-label">Access Permissions</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-bg-card rounded-xl">
                  {allPermissions.map((perm) => (
                    <label key={perm.id} className="flex items-center gap-3 cursor-pointer p-3 bg-white rounded-lg hover:bg-bg-card-hover transition-colors">
                      <input
                        type="checkbox"
                        className="hidden"
                        checked={formData.permissions.includes(perm.label)}
                        onChange={() => togglePermission(perm.label)}
                      />
                      <span className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        formData.permissions.includes(perm.label) 
                          ? 'bg-primary-medium border-primary-medium text-white' 
                          : 'border-[#d4c4b4]'
                      }`}>
                        {formData.permissions.includes(perm.label) && <Check size={14} />}
                      </span>
                      <span className="text-sm text-primary-dark">{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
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

export default Administrators;
