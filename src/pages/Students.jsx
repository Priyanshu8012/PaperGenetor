import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  X,
  GraduationCap,
  Mail,
  Phone,
  Calendar,
  Download,
  Upload,
  Eye,
  UserCheck,
  UserX
} from 'lucide-react';

const Students = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBatch, setFilterBatch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const [students, setStudents] = useState([
    { id: 1, name: 'Rahul Kumar', email: 'rahul.kumar@email.com', phone: '+91 98765 43210', batch: 'NEET 2026', enrollmentDate: '2025-04-15', status: 'Active', testsAttempted: 24, avgScore: 85, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { id: 2, name: 'Priya Sharma', email: 'priya.sharma@email.com', phone: '+91 98765 43211', batch: 'JEE 2026', enrollmentDate: '2025-03-20', status: 'Active', testsAttempted: 32, avgScore: 92, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
    { id: 3, name: 'Amit Patel', email: 'amit.patel@email.com', phone: '+91 98765 43212', batch: 'NEET 2026', enrollmentDate: '2025-05-01', status: 'Inactive', testsAttempted: 18, avgScore: 78, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { id: 4, name: 'Sneha Reddy', email: 'sneha.reddy@email.com', phone: '+91 98765 43213', batch: 'NEET 2025', enrollmentDate: '2024-06-15', status: 'Active', testsAttempted: 56, avgScore: 88, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
  ]);

  const batches = ['NEET 2025', 'NEET 2026', 'JEE 2025', 'JEE 2026'];

  const [formData, setFormData] = useState({ name: '', email: '', phone: '', batch: 'NEET 2026', status: 'Active' });

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBatch = !filterBatch || student.batch === filterBatch;
    const matchesStatus = !filterStatus || student.status === filterStatus;
    return matchesSearch && matchesBatch && matchesStatus;
  });

  const stats = {
    total: students.length,
    active: students.filter(s => s.status === 'Active').length,
    neet: students.filter(s => s.batch.includes('NEET')).length,
    jee: students.filter(s => s.batch.includes('JEE')).length,
  };

  const handleOpenModal = (student = null) => {
    if (student) {
      setEditingStudent(student);
      setFormData({ name: student.name, email: student.email, phone: student.phone, batch: student.batch, status: student.status });
    } else {
      setEditingStudent(null);
      setFormData({ name: '', email: '', phone: '', batch: 'NEET 2026', status: 'Active' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => { setShowModal(false); setEditingStudent(null); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...s, ...formData } : s));
    } else {
      const newStudent = { ...formData, id: Date.now(), enrollmentDate: new Date().toISOString().split('T')[0], testsAttempted: 0, avgScore: 0, avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=6b4c3a&color=fff` };
      setStudents([...students, newStudent]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => { if (window.confirm('Delete this student?')) setStudents(students.filter(s => s.id !== id)); };
  const toggleStatus = (id) => { setStudents(students.map(s => s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s)); };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl text-primary-dark mb-2">Students</h1>
          <p className="text-[#8b7b6b]">Manage student enrollments and track their progress</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-secondary py-2.5 px-4"><Upload size={18} />Import</button>
          <button className="btn btn-secondary py-2.5 px-4"><Download size={18} />Export</button>
          <button className="btn btn-primary" onClick={() => handleOpenModal()}><Plus size={20} />Add Student</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {[
          { icon: GraduationCap, value: stats.total, label: 'Total Students', color: 'text-primary-medium' },
          { icon: UserCheck, value: stats.active, label: 'Active', color: 'text-green-500' },
          { icon: GraduationCap, value: stats.neet, label: 'NEET', color: 'text-blue-500' },
          { icon: GraduationCap, value: stats.jee, label: 'JEE', color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <stat.icon size={24} className={stat.color} />
            <div>
              <span className="text-2xl font-bold text-primary-dark block">{stat.value}</span>
              <span className="text-xs text-[#8b7b6b]">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="search-box flex-1 min-w-[250px]">
          <Search size={20} />
          <input type="text" placeholder="Search students..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <select className="form-select py-2.5 text-sm min-w-[140px]" value={filterBatch} onChange={(e) => setFilterBatch(e.target.value)}>
          <option value="">All Batches</option>
          {batches.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        <select className="form-select py-2.5 text-sm min-w-[130px]" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="table-container">
          <table className="table min-w-[1000px]">
            <thead>
              <tr>
                <th>Student</th>
                <th>Contact</th>
                <th>Batch</th>
                <th>Enrolled</th>
                <th>Tests</th>
                <th>Avg Score</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={student.avatar} alt={student.name} className="w-10 h-10 rounded-full object-cover border-2 border-primary-accent" />
                      <span className="font-semibold text-primary-dark">{student.name}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-col gap-1 text-sm text-[#5a4a3a]">
                      <span className="flex items-center gap-2"><Mail size={14} className="text-[#8b7b6b]" />{student.email}</span>
                      <span className="flex items-center gap-2"><Phone size={14} className="text-[#8b7b6b]" />{student.phone}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${student.batch.includes('NEET') ? 'bg-blue-500/15 text-blue-600' : 'bg-purple-500/15 text-purple-600'}`}>
                      {student.batch}
                    </span>
                  </td>
                  <td>
                    <span className="flex items-center gap-2 text-sm text-[#5a4a3a]">
                      <Calendar size={14} className="text-[#8b7b6b]" />{student.enrollmentDate}
                    </span>
                  </td>
                  <td>{student.testsAttempted}</td>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div className="w-16 h-1.5 bg-bg-card rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${student.avgScore >= 80 ? 'bg-green-500' : student.avgScore >= 60 ? 'bg-orange-500' : 'bg-red-500'}`} style={{ width: `${student.avgScore}%` }} />
                      </div>
                      <span className="font-semibold text-sm">{student.avgScore}%</span>
                    </div>
                  </td>
                  <td>
                    <button 
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-opacity hover:opacity-80 ${student.status === 'Active' ? 'bg-green-500/15 text-green-600' : 'bg-red-500/15 text-red-600'}`}
                      onClick={() => toggleStatus(student.id)}
                    >
                      {student.status === 'Active' ? <UserCheck size={14} /> : <UserX size={14} />}
                      {student.status}
                    </button>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="action-btn bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white"><Eye size={16} /></button>
                      <button className="action-btn edit" onClick={() => handleOpenModal(student)}><Edit2 size={16} /></button>
                      <button className="action-btn delete" onClick={() => handleDelete(student.id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredStudents.length === 0 && (
          <div className="text-center py-16">
            <GraduationCap size={48} className="mx-auto text-[#8b7b6b] mb-4" />
            <h3 className="text-lg font-poppins text-primary-dark mb-2">No Students Found</h3>
            <p className="text-[#8b7b6b] text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
              <button className="modal-close" onClick={handleCloseModal}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input" placeholder="Enter student name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="form-label">Email</label>
                  <input type="email" className="form-input" placeholder="Enter email address" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                </div>
                <div>
                  <label className="form-label">Phone</label>
                  <input type="tel" className="form-input" placeholder="Enter phone number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                <div>
                  <label className="form-label">Batch</label>
                  <select className="form-select" value={formData.batch} onChange={(e) => setFormData({ ...formData, batch: e.target.value })}>
                    {batches.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Status</label>
                  <select className="form-select" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingStudent ? 'Update Student' : 'Add Student'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Students;
