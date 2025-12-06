import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, FolderTree, ChevronDown, ChevronRight, BookOpen, FileText } from 'lucide-react';

const Subjects = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('subject');
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [expandedSubjects, setExpandedSubjects] = useState(['Physics', 'Chemistry']);
  const [searchTerm, setSearchTerm] = useState('');

  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Physics', description: 'Fundamental principles of matter, energy, and their interactions', color: '#2196f3', chapters: [
      { id: 101, name: 'Kinematics', questions: 45, status: 'Active' },
      { id: 102, name: 'Laws of Motion', questions: 52, status: 'Active' },
      { id: 103, name: 'Work, Energy & Power', questions: 38, status: 'Active' },
    ]},
    { id: 2, name: 'Chemistry', description: 'Study of substances, their properties, and reactions', color: '#9c27b0', chapters: [
      { id: 201, name: 'Atomic Structure', questions: 40, status: 'Active' },
      { id: 202, name: 'Chemical Bonding', questions: 55, status: 'Active' },
    ]},
    { id: 3, name: 'Biology', description: 'Study of living organisms and life processes', color: '#4caf50', chapters: [
      { id: 301, name: 'Cell Biology', questions: 65, status: 'Active' },
      { id: 302, name: 'Genetics', questions: 58, status: 'Active' },
    ]},
    { id: 4, name: 'Mathematics', description: 'Study of numbers, quantities, and shapes', color: '#ff9800', chapters: [
      { id: 401, name: 'Algebra', questions: 50, status: 'Active' },
      { id: 402, name: 'Trigonometry', questions: 45, status: 'Active' },
    ]},
  ]);

  const [formData, setFormData] = useState({ name: '', description: '', color: '#6b4c3a', status: 'Active' });

  const toggleSubject = (name) => setExpandedSubjects(prev => prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]);
  
  const handleOpenModal = (type, subject = null, item = null) => {
    setModalType(type);
    setSelectedSubject(subject);
    setEditingItem(item);
    setFormData(item ? { name: item.name, description: item.description || '', color: item.color || '#6b4c3a', status: item.status || 'Active' } : { name: '', description: '', color: type === 'subject' ? '#6b4c3a' : '', status: 'Active' });
    setShowModal(true);
  };

  const handleCloseModal = () => { setShowModal(false); setSelectedSubject(null); setEditingItem(null); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalType === 'subject') {
      if (editingItem) {
        setSubjects(subjects.map(s => s.id === editingItem.id ? { ...s, name: formData.name, description: formData.description, color: formData.color } : s));
      } else {
        setSubjects([...subjects, { id: Date.now(), name: formData.name, description: formData.description, color: formData.color, chapters: [] }]);
      }
    } else {
      if (editingItem) {
        setSubjects(subjects.map(s => s.id === selectedSubject.id ? { ...s, chapters: s.chapters.map(c => c.id === editingItem.id ? { ...c, name: formData.name, status: formData.status } : c) } : s));
      } else {
        setSubjects(subjects.map(s => s.id === selectedSubject.id ? { ...s, chapters: [...s.chapters, { id: Date.now(), name: formData.name, questions: 0, status: formData.status }] } : s));
      }
    }
    handleCloseModal();
  };

  const handleDeleteSubject = (id) => { if (window.confirm('Delete this subject and all its chapters?')) setSubjects(subjects.filter(s => s.id !== id)); };
  const handleDeleteChapter = (subjectId, chapterId) => { if (window.confirm('Delete this chapter?')) setSubjects(subjects.map(s => s.id === subjectId ? { ...s, chapters: s.chapters.filter(c => c.id !== chapterId) } : s)); };

  const filteredSubjects = subjects.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.chapters.some(c => c.name.toLowerCase().includes(searchTerm.toLowerCase())));
  const getTotalQuestions = (subject) => subject.chapters.reduce((sum, c) => sum + c.questions, 0);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl text-primary-dark mb-2">Subjects & Chapters</h1>
          <p className="text-[#8b7b6b]">Organize your curriculum structure</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal('subject')}><Plus size={20} />Add Subject</button>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-6 mb-6">
        {[
          { icon: FolderTree, value: subjects.length, label: 'Subjects' },
          { icon: BookOpen, value: subjects.reduce((sum, s) => sum + s.chapters.length, 0), label: 'Chapters' },
          { icon: FileText, value: subjects.reduce((sum, s) => sum + getTotalQuestions(s), 0), label: 'Total Questions' },
        ].map((stat, i) => (
          <div key={i} className="flex items-center gap-4 bg-white px-7 py-5 rounded-2xl shadow-sm flex-1 min-w-[180px]">
            <stat.icon size={24} className="text-primary-medium" />
            <div>
              <span className="text-2xl font-bold text-primary-dark block">{stat.value}</span>
              <span className="text-sm text-[#8b7b6b]">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="search-box max-w-md">
          <Search size={20} />
          <input type="text" placeholder="Search subjects or chapters..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {/* Subjects Tree */}
      <div className="space-y-4">
        {filteredSubjects.map(subject => (
          <div key={subject.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center gap-4 p-5 border-l-4 hover:bg-bg-card/30 transition-colors" style={{ borderLeftColor: subject.color }}>
              <button className="text-[#8b7b6b] hover:text-primary-medium transition-colors" onClick={() => toggleSubject(subject.name)}>
                {expandedSubjects.includes(subject.name) ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
              </button>
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: subject.color }} />
              <div className="flex-1 cursor-pointer" onClick={() => toggleSubject(subject.name)}>
                <h3 className="font-poppins font-semibold text-primary-dark">{subject.name}</h3>
                <p className="text-sm text-[#8b7b6b]">{subject.description}</p>
              </div>
              <div className="hidden sm:flex gap-5 text-sm text-[#5a4a3a]">
                <span className="flex items-center gap-1.5"><BookOpen size={14} className="text-[#8b7b6b]" />{subject.chapters.length} chapters</span>
                <span className="flex items-center gap-1.5"><FileText size={14} className="text-[#8b7b6b]" />{getTotalQuestions(subject)} questions</span>
              </div>
              <div className="flex gap-2">
                <button className="action-btn add" onClick={() => handleOpenModal('chapter', subject)}><Plus size={16} /></button>
                <button className="action-btn edit" onClick={() => handleOpenModal('subject', null, subject)}><Edit2 size={16} /></button>
                <button className="action-btn delete" onClick={() => handleDeleteSubject(subject.id)}><Trash2 size={16} /></button>
              </div>
            </div>
            
            {expandedSubjects.includes(subject.name) && (
              <div className="px-5 pb-5 pl-16 space-y-2">
                {subject.chapters.map(chapter => (
                  <div key={chapter.id} className="flex items-center gap-4 p-3.5 bg-bg-card rounded-xl hover:bg-bg-card-hover transition-colors">
                    <span className="flex-1 font-medium text-sm text-primary-dark">{chapter.name}</span>
                    <span className={`badge ${chapter.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>{chapter.status}</span>
                    <span className="text-sm text-[#8b7b6b] min-w-[100px]">{chapter.questions} questions</span>
                    <div className="flex gap-1.5">
                      <button className="action-btn edit w-7 h-7" onClick={() => handleOpenModal('chapter', subject, chapter)}><Edit2 size={14} /></button>
                      <button className="action-btn delete w-7 h-7" onClick={() => handleDeleteChapter(subject.id, chapter.id)}><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
                {subject.chapters.length === 0 && (
                  <div className="text-center py-8 bg-bg-card rounded-xl">
                    <p className="text-[#8b7b6b] mb-3">No chapters yet</p>
                    <button className="btn btn-secondary py-2 px-4 text-sm" onClick={() => handleOpenModal('chapter', subject)}><Plus size={16} />Add First Chapter</button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingItem ? `Edit ${modalType === 'subject' ? 'Subject' : 'Chapter'}` : `Add New ${modalType === 'subject' ? 'Subject' : 'Chapter'}`}</h2>
              <button className="modal-close" onClick={handleCloseModal}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="form-label">{modalType === 'subject' ? 'Subject' : 'Chapter'} Name</label>
                <input type="text" className="form-input" placeholder={`Enter ${modalType} name`} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              {modalType === 'subject' && (
                <>
                  <div className="mb-5">
                    <label className="form-label">Description</label>
                    <textarea className="form-input resize-y" placeholder="Enter subject description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} />
                  </div>
                  <div className="mb-5">
                    <label className="form-label">Color</label>
                    <div className="flex gap-2.5 flex-wrap">
                      {['#2196f3', '#9c27b0', '#4caf50', '#ff9800', '#f44336', '#00bcd4', '#e91e63', '#795548'].map(color => (
                        <button key={color} type="button" className={`w-9 h-9 rounded-full transition-all hover:scale-110 ${formData.color === color ? 'ring-2 ring-offset-2 ring-primary-dark' : ''}`} style={{ backgroundColor: color }} onClick={() => setFormData({ ...formData, color })} />
                      ))}
                    </div>
                  </div>
                </>
              )}
              {modalType === 'chapter' && (
                <div className="mb-5">
                  <label className="form-label">Status</label>
                  <select className="form-select" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                  </select>
                </div>
              )}
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingItem ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subjects;
