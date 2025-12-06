import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter,
  Edit2, 
  Trash2, 
  X,
  BookOpen,
  Tag,
  CheckCircle,
  Upload,
  Download,
  Eye
} from 'lucide-react';

const QuestionBank = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    subject: '',
    chapter: '',
    difficulty: '',
    examType: ''
  });

  const [questions, setQuestions] = useState([
    {
      id: 1,
      question: 'A ball is thrown vertically upward with velocity 20 m/s. What is the maximum height reached?',
      options: ['20 m', '40 m', '10 m', '15 m'],
      correctAnswer: 0,
      subject: 'Physics',
      chapter: 'Kinematics',
      difficulty: 'Easy',
      examType: ['NEET', 'JEE'],
      marks: 4
    },
    {
      id: 2,
      question: 'Which of the following is an example of a redox reaction?',
      options: ['NaCl + AgNO₃ → AgCl + NaNO₃', '2H₂ + O₂ → 2H₂O', 'CaCO₃ → CaO + CO₂', 'NaOH + HCl → NaCl + H₂O'],
      correctAnswer: 1,
      subject: 'Chemistry',
      chapter: 'Redox Reactions',
      difficulty: 'Medium',
      examType: ['NEET', 'JEE'],
      marks: 4
    },
    {
      id: 3,
      question: 'The powerhouse of the cell is:',
      options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi apparatus'],
      correctAnswer: 1,
      subject: 'Biology',
      chapter: 'Cell Biology',
      difficulty: 'Easy',
      examType: ['NEET'],
      marks: 4
    },
  ]);

  const subjects = ['Physics', 'Chemistry', 'Biology', 'Mathematics'];
  const chapters = {
    Physics: ['Kinematics', 'Laws of Motion', 'Work & Energy', 'Rotational Motion'],
    Chemistry: ['Atomic Structure', 'Chemical Bonding', 'Redox Reactions', 'Thermodynamics'],
    Biology: ['Cell Biology', 'Genetics', 'Evolution', 'Human Physiology'],
    Mathematics: ['Algebra', 'Trigonometry', 'Calculus', 'Differentiation']
  };
  const difficulties = ['Easy', 'Medium', 'Hard'];
  const examTypes = ['NEET', 'JEE', 'JEE Advanced'];

  const [formData, setFormData] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    subject: 'Physics',
    chapter: '',
    difficulty: 'Medium',
    examType: ['NEET'],
    marks: 4
  });

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = !filters.subject || q.subject === filters.subject;
    const matchesChapter = !filters.chapter || q.chapter === filters.chapter;
    const matchesDifficulty = !filters.difficulty || q.difficulty === filters.difficulty;
    const matchesExamType = !filters.examType || q.examType.includes(filters.examType);
    return matchesSearch && matchesSubject && matchesChapter && matchesDifficulty && matchesExamType;
  });

  const handleOpenModal = (question = null) => {
    if (question) {
      setEditingQuestion(question);
      setFormData({ ...question });
    } else {
      setEditingQuestion(null);
      setFormData({
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        subject: 'Physics',
        chapter: '',
        difficulty: 'Medium',
        examType: ['NEET'],
        marks: 4
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingQuestion(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingQuestion) {
      setQuestions(questions.map(q => q.id === editingQuestion.id ? { ...formData, id: q.id } : q));
    } else {
      setQuestions([...questions, { ...formData, id: Date.now() }]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const updateOption = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const toggleExamType = (type) => {
    setFormData(prev => ({
      ...prev,
      examType: prev.examType.includes(type)
        ? prev.examType.filter(t => t !== type)
        : [...prev.examType, type]
    }));
  };

  const getSubjectColor = (subject) => {
    const colors = {
      Physics: 'bg-blue-500/15 text-blue-600',
      Chemistry: 'bg-purple-500/15 text-purple-600',
      Biology: 'bg-green-500/15 text-green-600',
      Mathematics: 'bg-orange-500/15 text-orange-600',
    };
    return colors[subject] || 'bg-gray-500/15 text-gray-600';
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl text-primary-dark mb-2">Question Bank</h1>
          <p className="text-[#8b7b6b]">Manage and organize your question repository</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-secondary py-2.5 px-4">
            <Upload size={18} />
            Import
          </button>
          <button className="btn btn-secondary py-2.5 px-4">
            <Download size={18} />
            Export
          </button>
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <Plus size={20} />
            Add Question
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-4 mb-6">
        <div className="flex items-center gap-3.5 bg-white px-5 py-4 rounded-xl shadow-sm flex-1 min-w-[150px]">
          <BookOpen size={24} className="text-primary-medium" />
          <div>
            <span className="text-2xl font-bold text-primary-dark block">{questions.length}</span>
            <span className="text-xs text-[#8b7b6b]">Total Questions</span>
          </div>
        </div>
        {subjects.map(subject => (
          <div key={subject} className="flex items-center gap-3.5 bg-white px-5 py-4 rounded-xl shadow-sm flex-1 min-w-[150px]">
            <Tag size={20} className="text-primary-medium" />
            <div>
              <span className="text-2xl font-bold text-primary-dark block">
                {questions.filter(q => q.subject === subject).length}
              </span>
              <span className="text-xs text-[#8b7b6b]">{subject}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 items-center">
        <div className="search-box flex-1 min-w-[250px]">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <Filter size={18} className="text-[#8b7b6b]" />
          <select className="form-select py-2.5 text-sm min-w-[130px]" value={filters.subject} onChange={(e) => setFilters({ ...filters, subject: e.target.value, chapter: '' })}>
            <option value="">All Subjects</option>
            {subjects.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="form-select py-2.5 text-sm min-w-[130px]" value={filters.chapter} onChange={(e) => setFilters({ ...filters, chapter: e.target.value })} disabled={!filters.subject}>
            <option value="">All Chapters</option>
            {filters.subject && chapters[filters.subject].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="form-select py-2.5 text-sm min-w-[130px]" value={filters.difficulty} onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}>
            <option value="">All Difficulties</option>
            {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-5">
        {filteredQuestions.map((question, index) => (
          <div key={question.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-wrap items-start gap-4 mb-4">
              <span className="bg-primary-dark text-white px-3.5 py-1.5 rounded-full text-sm font-semibold">Q{index + 1}</span>
              <div className="flex flex-wrap gap-2 flex-1">
                <span className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase ${getSubjectColor(question.subject)}`}>{question.subject}</span>
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase bg-bg-card text-[#5a4a3a]">{question.chapter}</span>
                <span className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase ${
                  question.difficulty === 'Easy' ? 'bg-green-500/15 text-green-600' :
                  question.difficulty === 'Medium' ? 'bg-orange-500/15 text-orange-600' :
                  'bg-red-500/15 text-red-600'
                }`}>{question.difficulty}</span>
                {question.examType.map(exam => (
                  <span key={exam} className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase bg-indigo-500/15 text-indigo-600">{exam}</span>
                ))}
              </div>
              <div className="flex gap-2">
                <button className="action-btn bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white"><Eye size={16} /></button>
                <button className="action-btn edit" onClick={() => handleOpenModal(question)}><Edit2 size={16} /></button>
                <button className="action-btn delete" onClick={() => handleDelete(question.id)}><Trash2 size={16} /></button>
              </div>
            </div>
            
            <div className="py-4 border-t border-b border-[#d4c4b4]">
              <p className="text-[15px] text-[#2d1f15] leading-relaxed mb-5">{question.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {question.options.map((option, optIndex) => (
                  <div 
                    key={optIndex} 
                    className={`flex items-center gap-3 p-3 rounded-xl ${
                      optIndex === question.correctAnswer 
                        ? 'bg-green-500/10 border-2 border-green-500' 
                        : 'bg-bg-card border-2 border-transparent'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                      optIndex === question.correctAnswer ? 'bg-green-500 text-white' : 'bg-primary-medium text-white'
                    }`}>
                      {String.fromCharCode(65 + optIndex)}
                    </span>
                    <span className="flex-1 text-sm">{option}</span>
                    {optIndex === question.correctAnswer && <CheckCircle size={16} className="text-green-500" />}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-3.5 text-sm text-[#8b7b6b]">Marks: {question.marks}</div>
          </div>
        ))}

        {filteredQuestions.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl">
            <BookOpen size={48} className="mx-auto text-[#8b7b6b] mb-4" />
            <h3 className="text-lg font-poppins text-primary-dark mb-2">No Questions Found</h3>
            <p className="text-[#8b7b6b] text-sm">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content max-w-[800px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingQuestion ? 'Edit Question' : 'Add New Question'}</h2>
              <button className="modal-close" onClick={handleCloseModal}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="form-label">Question</label>
                <textarea
                  className="form-input resize-y min-h-[100px]"
                  placeholder="Enter your question here..."
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  required
                />
              </div>

              <div className="mb-5">
                <label className="form-label">Options</label>
                <div className="space-y-3">
                  {formData.options.map((option, index) => (
                    <div key={index} className="flex gap-3 items-center">
                      <button
                        type="button"
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all ${
                          formData.correctAnswer === index 
                            ? 'bg-green-500 border-green-500 text-white' 
                            : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-green-500'
                        }`}
                        onClick={() => setFormData({ ...formData, correctAnswer: index })}
                      >
                        {String.fromCharCode(65 + index)}
                      </button>
                      <input
                        type="text"
                        className="form-input flex-1"
                        placeholder={`Option ${String.fromCharCode(65 + index)}`}
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        required
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#8b7b6b] mt-2">Click the letter to mark as correct answer</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="form-label">Subject</label>
                  <select className="form-select" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value, chapter: '' })}>
                    {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Chapter</label>
                  <select className="form-select" value={formData.chapter} onChange={(e) => setFormData({ ...formData, chapter: e.target.value })}>
                    <option value="">Select Chapter</option>
                    {chapters[formData.subject]?.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                <div>
                  <label className="form-label">Difficulty</label>
                  <select className="form-select" value={formData.difficulty} onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}>
                    {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Marks</label>
                  <input type="number" className="form-input" value={formData.marks} onChange={(e) => setFormData({ ...formData, marks: parseInt(e.target.value) })} min="1" />
                </div>
              </div>

              <div className="mt-5">
                <label className="form-label">Applicable Exams</label>
                <div className="flex flex-wrap gap-3">
                  {examTypes.map(exam => (
                    <label key={exam} className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                      formData.examType.includes(exam) 
                        ? 'border-primary-medium bg-primary-medium/10 text-primary-dark' 
                        : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-primary-light'
                    }`}>
                      <input type="checkbox" className="hidden" checked={formData.examType.includes(exam)} onChange={() => toggleExamType(exam)} />
                      <span className="text-sm font-medium">{exam}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editingQuestion ? 'Update Question' : 'Add Question'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionBank;
