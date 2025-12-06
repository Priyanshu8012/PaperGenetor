import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Shield, Users, Check, Settings, FileText, BookOpen, GraduationCap, BarChart3, Lock, Unlock } from 'lucide-react';

const AccessControl = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);

  const [roles, setRoles] = useState([
    { id: 1, name: 'Super Admin', description: 'Full system access with all permissions', color: '#6b4c3a', usersCount: 1, isSystem: true, permissions: { administrators: { view: true, create: true, edit: true, delete: true }, students: { view: true, create: true, edit: true, delete: true }, papers: { view: true, create: true, edit: true, delete: true }, questions: { view: true, create: true, edit: true, delete: true }, subjects: { view: true, create: true, edit: true, delete: true }, tests: { view: true, create: true, edit: true, delete: true }, reports: { view: true, create: true, edit: true, delete: true }, settings: { view: true, create: true, edit: true, delete: true } } },
    { id: 2, name: 'Admin', description: 'Administrative access with most permissions', color: '#2196f3', usersCount: 5, isSystem: false, permissions: { administrators: { view: true, create: false, edit: false, delete: false }, students: { view: true, create: true, edit: true, delete: false }, papers: { view: true, create: true, edit: true, delete: true }, questions: { view: true, create: true, edit: true, delete: true }, subjects: { view: true, create: true, edit: true, delete: false }, tests: { view: true, create: true, edit: true, delete: true }, reports: { view: true, create: true, edit: false, delete: false }, settings: { view: true, create: false, edit: false, delete: false } } },
    { id: 3, name: 'Content Manager', description: 'Manages questions, papers, and subjects', color: '#9c27b0', usersCount: 3, isSystem: false, permissions: { administrators: { view: false, create: false, edit: false, delete: false }, students: { view: true, create: false, edit: false, delete: false }, papers: { view: true, create: true, edit: true, delete: false }, questions: { view: true, create: true, edit: true, delete: true }, subjects: { view: true, create: true, edit: true, delete: false }, tests: { view: true, create: false, edit: false, delete: false }, reports: { view: true, create: false, edit: false, delete: false }, settings: { view: false, create: false, edit: false, delete: false } } },
    { id: 4, name: 'View Only', description: 'Read-only access to view data', color: '#ff9800', usersCount: 4, isSystem: false, permissions: { administrators: { view: false, create: false, edit: false, delete: false }, students: { view: true, create: false, edit: false, delete: false }, papers: { view: true, create: false, edit: false, delete: false }, questions: { view: true, create: false, edit: false, delete: false }, subjects: { view: true, create: false, edit: false, delete: false }, tests: { view: true, create: false, edit: false, delete: false }, reports: { view: true, create: false, edit: false, delete: false }, settings: { view: false, create: false, edit: false, delete: false } } },
  ]);

  const modules = [
    { key: 'administrators', label: 'Administrators', icon: Users },
    { key: 'students', label: 'Students', icon: GraduationCap },
    { key: 'papers', label: 'Paper Generator', icon: FileText },
    { key: 'questions', label: 'Question Bank', icon: BookOpen },
    { key: 'subjects', label: 'Subjects & Chapters', icon: BookOpen },
    { key: 'tests', label: 'Tests', icon: FileText },
    { key: 'reports', label: 'Reports', icon: BarChart3 },
    { key: 'settings', label: 'Settings', icon: Settings },
  ];

  const actions = ['view', 'create', 'edit', 'delete'];

  const [formData, setFormData] = useState({ name: '', description: '', color: '#6b4c3a', permissions: {} });

  const handleOpenModal = (role = null) => {
    if (role) {
      setEditingRole(role);
      setFormData({ name: role.name, description: role.description, color: role.color, permissions: { ...role.permissions } });
    } else {
      setEditingRole(null);
      const defaultPermissions = {};
      modules.forEach(m => { defaultPermissions[m.key] = { view: false, create: false, edit: false, delete: false }; });
      setFormData({ name: '', description: '', color: '#6b4c3a', permissions: defaultPermissions });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => { setShowModal(false); setEditingRole(null); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingRole) { setRoles(roles.map(r => r.id === editingRole.id ? { ...r, ...formData } : r)); }
    else { setRoles([...roles, { ...formData, id: Date.now(), usersCount: 0, isSystem: false }]); }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    const role = roles.find(r => r.id === id);
    if (role.isSystem) { alert('System roles cannot be deleted.'); return; }
    if (window.confirm('Delete this role?')) setRoles(roles.filter(r => r.id !== id));
  };

  const togglePermission = (moduleKey, action) => {
    setFormData(prev => ({
      ...prev,
      permissions: { ...prev.permissions, [moduleKey]: { ...prev.permissions[moduleKey], [action]: !prev.permissions[moduleKey][action] } }
    }));
  };

  const toggleAllModule = (moduleKey) => {
    const allEnabled = actions.every(a => formData.permissions[moduleKey][a]);
    setFormData(prev => ({
      ...prev,
      permissions: { ...prev.permissions, [moduleKey]: { view: !allEnabled, create: !allEnabled, edit: !allEnabled, delete: !allEnabled } }
    }));
  };

  const getPermissionCount = (permissions) => Object.values(permissions).reduce((count, module) => count + Object.values(module).filter(v => v).length, 0);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl text-primary-dark mb-2">Access Control</h1>
          <p className="text-[#8b7b6b]">Manage roles and permissions for administrators</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}><Plus size={20} />Create Role</button>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {roles.map(role => (
          <div key={role.id} className="bg-white rounded-2xl p-6 shadow-sm border-t-4 hover:-translate-y-1 hover:shadow-md transition-all" style={{ borderTopColor: role.color }}>
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: role.color }}>
                <Shield size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-poppins text-lg font-semibold text-primary-dark mb-1">{role.name}</h3>
                <p className="text-sm text-[#8b7b6b]">{role.description}</p>
              </div>
              {!role.isSystem ? (
                <div className="flex gap-2">
                  <button className="action-btn edit" onClick={() => handleOpenModal(role)}><Edit2 size={16} /></button>
                  <button className="action-btn delete" onClick={() => handleDelete(role.id)}><Trash2 size={16} /></button>
                </div>
              ) : (
                <span className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-medium/10 text-primary-medium text-xs font-semibold rounded-full"><Lock size={14} />System</span>
              )}
            </div>
            <div className="flex gap-5 py-4 border-t border-b border-[#d4c4b4] mb-4 text-sm text-[#5a4a3a]">
              <span className="flex items-center gap-2"><Users size={18} className="text-[#8b7b6b]" />{role.usersCount} users</span>
              <span className="flex items-center gap-2"><Shield size={18} className="text-[#8b7b6b]" />{getPermissionCount(role.permissions)} permissions</span>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-wide text-[#8b7b6b] font-semibold mb-3">Key Permissions:</h4>
              <div className="flex flex-wrap gap-2">
                {modules.slice(0, 5).map(module => {
                  const hasAccess = role.permissions[module.key]?.view;
                  return (
                    <span key={module.key} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium ${hasAccess ? 'bg-green-500/10 text-green-600' : 'bg-bg-card text-[#8b7b6b]'}`}>
                      {hasAccess ? <Unlock size={12} /> : <Lock size={12} />}{module.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content max-w-[900px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingRole ? 'Edit Role' : 'Create New Role'}</h2>
              <button className="modal-close" onClick={handleCloseModal}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="form-label">Role Name</label>
                  <input type="text" className="form-input" placeholder="Enter role name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div>
                  <label className="form-label">Color</label>
                  <div className="flex gap-2 flex-wrap">
                    {['#6b4c3a', '#2196f3', '#9c27b0', '#4caf50', '#ff9800', '#f44336', '#00bcd4', '#e91e63'].map(color => (
                      <button key={color} type="button" className={`w-8 h-8 rounded-full transition-all hover:scale-110 ${formData.color === color ? 'ring-2 ring-offset-2 ring-primary-dark' : ''}`} style={{ backgroundColor: color }} onClick={() => setFormData({ ...formData, color })} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-5 mb-6">
                <label className="form-label">Description</label>
                <input type="text" className="form-input" placeholder="Enter role description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>

              <div>
                <h3 className="font-poppins font-semibold text-primary-dark mb-4">Permissions Matrix</h3>
                <div className="border border-[#d4c4b4] rounded-xl overflow-hidden overflow-x-auto">
                  <div className="grid grid-cols-[2fr_repeat(5,1fr)] min-w-[600px] bg-bg-card text-xs font-semibold uppercase tracking-wide text-primary-dark">
                    <div className="p-3">Module</div>
                    {actions.map(action => <div key={action} className="p-3 text-center">{action}</div>)}
                    <div className="p-3 text-center">All</div>
                  </div>
                  {modules.map((module, idx) => {
                    const ModuleIcon = module.icon;
                    const allEnabled = actions.every(a => formData.permissions[module.key]?.[a]);
                    return (
                      <div key={module.key} className={`grid grid-cols-[2fr_repeat(5,1fr)] min-w-[600px] border-t border-[#d4c4b4] ${idx % 2 === 1 ? 'bg-bg-card/30' : ''}`}>
                        <div className="p-3 flex items-center gap-2.5 font-medium text-primary-dark text-sm">
                          <ModuleIcon size={16} className="text-[#8b7b6b]" />{module.label}
                        </div>
                        {actions.map(action => (
                          <div key={action} className="p-3 flex items-center justify-center">
                            <label className="cursor-pointer">
                              <input type="checkbox" className="hidden" checked={formData.permissions[module.key]?.[action] || false} onChange={() => togglePermission(module.key, action)} />
                              <span className={`w-6 h-6 rounded flex items-center justify-center border-2 transition-all ${formData.permissions[module.key]?.[action] ? 'bg-green-500 border-green-500 text-white' : 'border-[#d4c4b4]'}`}>
                                {formData.permissions[module.key]?.[action] && <Check size={14} />}
                              </span>
                            </label>
                          </div>
                        ))}
                        <div className="p-3 flex items-center justify-center">
                          <button type="button" className={`px-3 py-1.5 rounded text-[11px] font-semibold border transition-all ${allEnabled ? 'bg-red-500/10 border-red-500 text-red-600' : 'bg-bg-card border-[#d4c4b4] text-[#5a4a3a] hover:border-primary-light'}`} onClick={() => toggleAllModule(module.key)}>
                            {allEnabled ? 'Revoke' : 'Grant'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingRole ? 'Update Role' : 'Create Role'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessControl;
