import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Calendar, Clock, Users, Play, Pause, CheckCircle, Copy, BarChart3 } from 'lucide-react';

const Tests = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingTest, setEditingTest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const [tests, setTests] = useState([
    { id: 1, name: 'NEET Full Syllabus Mock Test 1', examType: 'NEET', questions: 180, duration: 180, totalMarks: 720, scheduledDate: '2025-12-08', scheduledTime: '09:00', enrolledStudents: 450, attemptedStudents: 0, status: 'Scheduled', createdBy: 'Admin Sharma' },
    { id: 2, name: 'JEE Main Practice Set - Physics', examType: 'JEE', questions: 30, duration: 60, totalMarks: 120, scheduledDate: '2025-12-10', scheduledTime: '14:00', enrolledStudents: 380, attemptedStudents: 0, status: 'Draft', createdBy: 'Admin Verma' },
    { id: 3, name: 'Biology Weekly Test - Week 48', examType: 'NEET', questions: 45, duration: 45, totalMarks: 180, scheduledDate: '2025-12-05', scheduledTime: '10:00', enrolledStudents: 520, attemptedStudents: 485, status: 'Completed', createdBy: 'Admin Patel' },
    { id: 4, name: 'Chemistry Chapter Test - Organic', examType: 'NEET', questions: 30, duration: 30, totalMarks: 120, scheduledDate: '2025-12-06', scheduledTime: '11:00', enrolledStudents: 600, attemptedStudents: 0, status: 'Live', createdBy: 'Admin Sharma' },
  ]);

  const [formData, setFormData] = useState({ name: '', examType: 'NEET', questions: 45, duration: 60, totalMarks: 180, scheduledDate: '', scheduledTime: '', status: 'Draft' });

  const statuses = ['Draft', 'Scheduled', 'Live', 'Completed', 'Cancelled'];
  const examTypes = ['NEET', 'JEE', 'JEE Advanced', 'Custom'];

  const filteredTests = tests.filter(test => {
    const matchesSearch = test.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || test.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const counts = { total: tests.length, scheduled: tests.filter(t => t.status === 'Scheduled').length, live: tests.filter(t => t.status === 'Live').length, completed: tests.filter(t => t.status === 'Completed').length };

  const handleOpenModal = (test = null) => {
    if (test) { setEditingTest(test); setFormData({ ...test }); }
    else { setEditingTest(null); setFormData({ name: '', examType: 'NEET', questions: 45, duration: 60, totalMarks: 180, scheduledDate: '', scheduledTime: '', status: 'Draft' }); }
    setShowModal(true);
  };

  const handleCloseModal = () => { setShowModal(false); setEditingTest(null); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTest) { setTests(tests.map(t => t.id === editingTest.id ? { ...t, ...formData } : t)); }
    else { setTests([...tests, { ...formData, id: Date.now(), enrolledStudents: 0, attemptedStudents: 0, createdBy: 'Super Admin' }]); }
    handleCloseModal();
  };

  const handleDelete = (id) => { if (window.confirm('Delete this test?')) setTests(tests.filter(t => t.id !== id)); };

  const getStatusIcon = (status) => {
    if (status === 'Live') return <Play size={14} />;
    if (status === 'Scheduled') return <Clock size={14} />;
    if (status === 'Completed') return <CheckCircle size={14} />;
    if (status === 'Draft') return <Edit2 size={14} />;
    return <Pause size={14} />;
  };

  const getStatusColor = (status) => {
    const colors = { Live: 'bg-green-500/15 text-green-600', Scheduled: 'bg-blue-500/15 text-blue-600', Completed: 'bg-orange-500/15 text-orange-600', Draft: 'bg-gray-500/15 text-gray-600', Cancelled: 'bg-red-500/15 text-red-600' };
    return colors[status] || colors.Draft;
  };

  const getCardBorderColor = (status) => {
    const colors = { Live: 'border-green-500', Scheduled: 'border-blue-500', Completed: 'border-orange-500', Draft: 'border-gray-400' };
    return colors[status] || 'border-primary-medium';
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl text-primary-dark mb-2">Tests Management</h1>
          <p className="text-[#8b7b6b]">Create, schedule, and manage your tests</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}><Plus size={20} />Create Test</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {[
          { icon: Calendar, value: counts.total, label: 'Total Tests', gradient: 'from-primary-medium to-primary-dark' },
          { icon: Clock, value: counts.scheduled, label: 'Scheduled', gradient: 'from-blue-500 to-blue-600' },
          { icon: Play, value: counts.live, label: 'Live Now', gradient: 'from-green-500 to-green-600' },
          { icon: CheckCircle, value: counts.completed, label: 'Completed', gradient: 'from-orange-500 to-orange-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white`}>
              <stat.icon size={24} />
            </div>
            <div>
              <span className="text-3xl font-bold text-primary-dark block">{stat.value}</span>
              <span className="text-sm text-[#8b7b6b]">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 items-center">
        <div className="search-box flex-1 min-w-[250px]">
          <Search size={20} />
          <input type="text" placeholder="Search tests..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className={`px-4 py-2.5 rounded-full text-sm font-medium border-2 transition-all ${filterStatus === '' ? 'bg-primary-dark border-primary-dark text-white' : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-primary-light'}`} onClick={() => setFilterStatus('')}>All</button>
          {statuses.slice(0, 4).map(status => (
            <button key={status} className={`px-4 py-2.5 rounded-full text-sm font-medium border-2 transition-all ${filterStatus === status ? 'bg-primary-dark border-primary-dark text-white' : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-primary-light'}`} onClick={() => setFilterStatus(status)}>{status}</button>
          ))}
        </div>
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTests.map(test => (
          <div key={test.id} className={`bg-white rounded-2xl p-6 shadow-sm border-t-4 ${getCardBorderColor(test.status)} hover:-translate-y-1 hover:shadow-md transition-all`}>
            <div className="flex justify-between items-start mb-3.5">
              <span className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase ${test.examType === 'NEET' ? 'bg-blue-500/15 text-blue-600' : test.examType === 'JEE' ? 'bg-purple-500/15 text-purple-600' : 'bg-orange-500/15 text-orange-600'}`}>{test.examType}</span>
              <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(test.status)}`}>{getStatusIcon(test.status)}{test.status}</span>
            </div>
            <h3 className="font-poppins font-semibold text-primary-dark mb-4 leading-snug">{test.name}</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[
                { label: 'Questions', value: test.questions },
                { label: 'Duration', value: `${test.duration} mins` },
                { label: 'Total Marks', value: test.totalMarks },
                { label: 'Scheduled', value: test.scheduledDate || 'Not set' },
              ].map(item => (
                <div key={item.label} className="p-2.5 bg-bg-card rounded-lg">
                  <span className="text-[10px] uppercase text-[#8b7b6b] tracking-wide">{item.label}</span>
                  <span className="block text-sm font-semibold text-primary-dark">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 py-3 border-t border-[#d4c4b4] text-sm text-[#5a4a3a]">
              <Users size={16} className="text-primary-medium" />
              <span>{test.enrolledStudents} enrolled</span>
              {test.attemptedStudents > 0 && <span className="text-[#8b7b6b]">• {test.attemptedStudents} attempted</span>}
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-[#d4c4b4]">
              <span className="text-xs text-[#8b7b6b]">By {test.createdBy}</span>
              <div className="flex gap-1.5">
                <button className="action-btn w-8 h-8 bg-bg-card text-[#5a4a3a] hover:bg-primary-medium hover:text-white"><BarChart3 size={16} /></button>
                <button className="action-btn w-8 h-8 bg-bg-card text-[#5a4a3a] hover:bg-primary-medium hover:text-white"><Copy size={16} /></button>
                <button className="action-btn edit w-8 h-8" onClick={() => handleOpenModal(test)}><Edit2 size={16} /></button>
                <button className="action-btn delete w-8 h-8" onClick={() => handleDelete(test.id)}><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTests.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl">
          <Calendar size={48} className="mx-auto text-[#8b7b6b] mb-4" />
          <h3 className="text-lg font-poppins text-primary-dark mb-2">No Tests Found</h3>
          <p className="text-[#8b7b6b] text-sm">Create your first test or adjust your filters</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content max-w-[650px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingTest ? 'Edit Test' : 'Create New Test'}</h2>
              <button className="modal-close" onClick={handleCloseModal}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="form-label">Test Name</label>
                <input type="text" className="form-input" placeholder="Enter test name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="form-label">Exam Type</label>
                  <select className="form-select" value={formData.examType} onChange={(e) => setFormData({ ...formData, examType: e.target.value })}>
                    {examTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Status</label>
                  <select className="form-select" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
                <div>
                  <label className="form-label">Questions</label>
                  <input type="number" className="form-input" value={formData.questions} onChange={(e) => setFormData({ ...formData, questions: parseInt(e.target.value) })} min="1" />
                </div>
                <div>
                  <label className="form-label">Duration (mins)</label>
                  <input type="number" className="form-input" value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })} min="1" />
                </div>
                <div>
                  <label className="form-label">Total Marks</label>
                  <input type="number" className="form-input" value={formData.totalMarks} onChange={(e) => setFormData({ ...formData, totalMarks: parseInt(e.target.value) })} min="1" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                <div>
                  <label className="form-label">Scheduled Date</label>
                  <input type="date" className="form-input" value={formData.scheduledDate} onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })} />
                </div>
                <div>
                  <label className="form-label">Scheduled Time</label>
                  <input type="time" className="form-input" value={formData.scheduledTime} onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })} />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingTest ? 'Update Test' : 'Create Test'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tests;
