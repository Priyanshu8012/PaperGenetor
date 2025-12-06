import { useState } from 'react';
import { 
  FileText, 
  Settings2, 
  Download, 
  Eye, 
  Plus,
  Minus,
  RefreshCw,
  CheckCircle,
  Clock,
  BookOpen,
  Target,
  Zap,
  Upload,
  Trash2,
  Edit2,
  X,
  Save,
  ChevronRight,
  FileUp,
  List,
  GripVertical
} from 'lucide-react';

const PaperGenerator = () => {
  const [activeTab, setActiveTab] = useState('create'); // 'create', 'upload', 'questions'
  const [examType, setExamType] = useState('NEET');
  const [showQuestionModal, setShowQuestionModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [editingQuestionIndex, setEditingQuestionIndex] = useState(null);
  
  const [paperSettings, setPaperSettings] = useState({
    title: '',
    duration: 180,
    totalMarks: 720,
    negativeMarking: true,
    negativeMarkValue: 1,
    marksPerQuestion: 4,
    shuffleQuestions: true,
    showAnswers: false,
  });

  const [paperQuestions, setPaperQuestions] = useState([]);
  
  const [questionForm, setQuestionForm] = useState({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: 0,
    subject: 'Physics',
    chapter: '',
    difficulty: 'Medium',
    marks: 4,
    explanation: ''
  });

  const [generatedPapers, setGeneratedPapers] = useState([
    { id: 1, title: 'NEET Full Syllabus Mock Test 1', examType: 'NEET', questions: 180, date: '2025-12-01', status: 'Published' },
    { id: 2, title: 'JEE Main Physics Practice', examType: 'JEE', questions: 30, date: '2025-12-03', status: 'Draft' },
  ]);

  const examConfigs = {
    NEET: { subjects: ['Physics', 'Chemistry', 'Biology (Botany)', 'Biology (Zoology)'], defaultDuration: 180, defaultMarks: 720 },
    JEE: { subjects: ['Physics', 'Chemistry', 'Mathematics'], defaultDuration: 180, defaultMarks: 300 },
    'JEE Advanced': { subjects: ['Physics', 'Chemistry', 'Mathematics'], defaultDuration: 180, defaultMarks: 180 },
    'Custom': { subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English', 'General Knowledge'], defaultDuration: 120, defaultMarks: 100 }
  };

  const chapters = {
    Physics: ['Kinematics', 'Laws of Motion', 'Work & Energy', 'Rotational Motion', 'Gravitation', 'Thermodynamics', 'Waves', 'Optics', 'Electrostatics', 'Current Electricity', 'Magnetism', 'Modern Physics'],
    Chemistry: ['Atomic Structure', 'Chemical Bonding', 'Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Organic Chemistry', 'Inorganic Chemistry', 'Electrochemistry', 'Coordination Compounds'],
    Biology: ['Cell Biology', 'Genetics', 'Evolution', 'Human Physiology', 'Plant Physiology', 'Ecology', 'Biotechnology', 'Reproduction'],
    'Biology (Botany)': ['Plant Morphology', 'Plant Anatomy', 'Plant Physiology', 'Plant Reproduction', 'Plant Ecology', 'Plant Biotechnology'],
    'Biology (Zoology)': ['Animal Diversity', 'Structural Organization', 'Human Physiology', 'Reproduction', 'Genetics', 'Evolution', 'Human Health'],
    Mathematics: ['Algebra', 'Trigonometry', 'Calculus', 'Coordinate Geometry', 'Vectors', 'Probability', '3D Geometry', 'Differential Equations'],
    English: ['Grammar', 'Reading Comprehension', 'Vocabulary', 'Writing Skills'],
    'General Knowledge': ['Current Affairs', 'History', 'Geography', 'Science', 'Politics']
  };

  const difficulties = ['Easy', 'Medium', 'Hard'];

  const handleExamTypeChange = (type) => {
    setExamType(type);
    const config = examConfigs[type];
    setPaperSettings(prev => ({
      ...prev,
      duration: config.defaultDuration,
      totalMarks: config.defaultMarks,
    }));
  };

  const openQuestionModal = (index = null) => {
    if (index !== null) {
      setEditingQuestionIndex(index);
      setQuestionForm({ ...paperQuestions[index] });
    } else {
      setEditingQuestionIndex(null);
      setQuestionForm({
        question: '',
        options: ['', '', '', ''],
        correctAnswer: 0,
        subject: examConfigs[examType].subjects[0],
        chapter: '',
        difficulty: 'Medium',
        marks: paperSettings.marksPerQuestion,
        explanation: ''
      });
    }
    setShowQuestionModal(true);
  };

  const closeQuestionModal = () => {
    setShowQuestionModal(false);
    setEditingQuestionIndex(null);
  };

  const handleSaveQuestion = () => {
    if (!questionForm.question.trim() || questionForm.options.some(opt => !opt.trim())) {
      alert('Please fill in the question and all options');
      return;
    }

    if (editingQuestionIndex !== null) {
      setPaperQuestions(prev => prev.map((q, i) => i === editingQuestionIndex ? { ...questionForm, id: q.id } : q));
    } else {
      setPaperQuestions(prev => [...prev, { ...questionForm, id: Date.now() }]);
    }
    closeQuestionModal();
  };

  const handleDeleteQuestion = (index) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      setPaperQuestions(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateOption = (index, value) => {
    const newOptions = [...questionForm.options];
    newOptions[index] = value;
    setQuestionForm({ ...questionForm, options: newOptions });
  };

  const calculateTotalMarks = () => paperQuestions.reduce((sum, q) => sum + q.marks, 0);

  const handleGeneratePaper = () => {
    if (paperQuestions.length === 0) {
      alert('Please add at least one question to the paper');
      return;
    }
    if (!paperSettings.title.trim()) {
      alert('Please enter a paper title');
      return;
    }

    const newPaper = {
      id: Date.now(),
      title: paperSettings.title,
      examType,
      questions: paperQuestions.length,
      totalMarks: calculateTotalMarks(),
      date: new Date().toISOString().split('T')[0],
      status: 'Draft',
      paperData: { settings: paperSettings, questions: paperQuestions }
    };
    setGeneratedPapers([newPaper, ...generatedPapers]);
    alert('Paper saved successfully! You can preview and publish it from the list below.');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // In a real app, you'd parse the file (CSV, Excel, etc.)
      alert(`File "${file.name}" uploaded! In production, this would parse and import questions.`);
    }
  };

  const getSubjectCount = (subject) => paperQuestions.filter(q => q.subject === subject).length;
  const getDifficultyCount = (diff) => paperQuestions.filter(q => q.difficulty === diff).length;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl text-primary-dark mb-2">Paper Generator</h1>
          <p className="text-[#8b7b6b]">Create customized NEET, JEE and other exam papers with MCQ questions</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 p-1 bg-white rounded-xl shadow-sm inline-flex">
        {[
          { id: 'create', label: 'Create Paper', icon: FileText },
          { id: 'questions', label: 'Add Questions', icon: List },
          { id: 'upload', label: 'Upload Questions', icon: Upload },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium text-sm transition-all ${
              activeTab === tab.id 
                ? 'bg-gradient-to-r from-primary-medium to-primary-dark text-white shadow-md' 
                : 'text-[#5a4a3a] hover:bg-bg-card'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-6 items-start">
        <div className="space-y-6">
          {/* Create Paper Tab */}
          {activeTab === 'create' && (
            <>
              {/* Exam Type Selection */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="flex items-center gap-2.5 text-lg font-poppins font-semibold text-primary-dark mb-5">
                  <Target size={20} className="text-primary-medium" />
                  Select Exam Type
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.keys(examConfigs).map((type) => (
                    <button
                      key={type}
                      className={`flex flex-col items-center gap-2.5 p-5 rounded-xl border-2 transition-all ${
                        examType === type 
                          ? 'border-primary-medium bg-primary-medium/10 text-primary-dark' 
                          : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-primary-light hover:bg-bg-card'
                      }`}
                      onClick={() => handleExamTypeChange(type)}
                    >
                      <FileText size={24} />
                      <span className="font-semibold text-sm">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Paper Settings */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="flex items-center gap-2.5 text-lg font-poppins font-semibold text-primary-dark mb-5">
                  <Settings2 size={20} className="text-primary-medium" />
                  Paper Settings
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="form-label">Paper Title *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder={`${examType} Mock Test - ${new Date().toLocaleDateString()}`}
                      value={paperSettings.title}
                      onChange={(e) => setPaperSettings({ ...paperSettings, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="form-label">Duration (minutes)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={paperSettings.duration}
                      onChange={(e) => setPaperSettings({ ...paperSettings, duration: parseInt(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="form-label">Marks Per Question</label>
                    <input
                      type="number"
                      className="form-input"
                      value={paperSettings.marksPerQuestion}
                      onChange={(e) => setPaperSettings({ ...paperSettings, marksPerQuestion: parseInt(e.target.value) })}
                    />
                  </div>
                  <div>
                    <label className="form-label">Negative Marking</label>
                    <input
                      type="number"
                      className="form-input"
                      value={paperSettings.negativeMarkValue}
                      onChange={(e) => setPaperSettings({ ...paperSettings, negativeMarkValue: parseFloat(e.target.value) })}
                      step="0.25"
                      disabled={!paperSettings.negativeMarking}
                    />
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-6 pt-4 border-t border-[#d4c4b4]">
                  {[
                    { key: 'negativeMarking', label: 'Negative Marking' },
                    { key: 'shuffleQuestions', label: 'Shuffle Questions' },
                    { key: 'showAnswers', label: 'Show Answer Key' },
                  ].map(({ key, label }) => (
                    <label key={key} className="flex items-center gap-3 cursor-pointer text-sm text-[#5a4a3a]">
                      <input type="checkbox" className="hidden" checked={paperSettings[key]} onChange={(e) => setPaperSettings({ ...paperSettings, [key]: e.target.checked })} />
                      <span className={`w-11 h-6 rounded-full relative transition-colors ${paperSettings[key] ? 'bg-primary-medium' : 'bg-[#d4c4b4]'}`}>
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${paperSettings[key] ? 'translate-x-5' : ''}`} />
                      </span>
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Add Questions Tab */}
          {activeTab === 'questions' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="flex items-center gap-2.5 text-lg font-poppins font-semibold text-primary-dark">
                  <BookOpen size={20} className="text-primary-medium" />
                  Paper Questions ({paperQuestions.length})
                </h3>
                <button className="btn btn-primary py-2.5 px-4" onClick={() => openQuestionModal()}>
                  <Plus size={18} />
                  Add Question
                </button>
              </div>

              {paperQuestions.length === 0 ? (
                <div className="text-center py-16 border-2 border-dashed border-[#d4c4b4] rounded-xl">
                  <BookOpen size={48} className="mx-auto text-[#8b7b6b] mb-4" />
                  <h4 className="text-lg font-semibold text-primary-dark mb-2">No Questions Added Yet</h4>
                  <p className="text-[#8b7b6b] mb-5">Start adding MCQ questions to your paper</p>
                  <button className="btn btn-primary" onClick={() => openQuestionModal()}>
                    <Plus size={18} />
                    Add First Question
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {paperQuestions.map((q, index) => (
                    <div key={q.id} className="p-4 border border-[#d4c4b4] rounded-xl hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="flex items-center justify-center w-8 h-8 bg-primary-dark text-white rounded-full text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-blue-500/15 text-blue-600 text-[10px] font-semibold rounded-full uppercase">{q.subject}</span>
                            <span className={`px-2 py-0.5 text-[10px] font-semibold rounded-full uppercase ${
                              q.difficulty === 'Easy' ? 'bg-green-500/15 text-green-600' :
                              q.difficulty === 'Medium' ? 'bg-orange-500/15 text-orange-600' :
                              'bg-red-500/15 text-red-600'
                            }`}>{q.difficulty}</span>
                            <span className="px-2 py-0.5 bg-primary-medium/15 text-primary-medium text-[10px] font-semibold rounded-full">{q.marks} marks</span>
                          </div>
                          <p className="text-sm text-primary-dark font-medium mb-3 line-clamp-2">{q.question}</p>
                          <div className="grid grid-cols-2 gap-2">
                            {q.options.map((opt, optIndex) => (
                              <div key={optIndex} className={`flex items-center gap-2 p-2 rounded-lg text-xs ${
                                optIndex === q.correctAnswer ? 'bg-green-500/10 border border-green-500' : 'bg-bg-card'
                              }`}>
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                  optIndex === q.correctAnswer ? 'bg-green-500 text-white' : 'bg-primary-medium/20 text-primary-dark'
                                }`}>
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                                <span className="truncate">{opt}</span>
                                {optIndex === q.correctAnswer && <CheckCircle size={12} className="text-green-500 ml-auto flex-shrink-0" />}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-1.5 flex-shrink-0">
                          <button className="action-btn edit w-8 h-8" onClick={() => openQuestionModal(index)}><Edit2 size={14} /></button>
                          <button className="action-btn delete w-8 h-8" onClick={() => handleDeleteQuestion(index)}><Trash2 size={14} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Upload Questions Tab */}
          {activeTab === 'upload' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="flex items-center gap-2.5 text-lg font-poppins font-semibold text-primary-dark mb-5">
                <Upload size={20} className="text-primary-medium" />
                Upload Questions
              </h3>
              
              <div className="border-2 border-dashed border-[#d4c4b4] rounded-xl p-10 text-center hover:border-primary-medium transition-colors">
                <input type="file" id="file-upload" className="hidden" accept=".csv,.xlsx,.xls" onChange={handleFileUpload} />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <FileUp size={56} className="mx-auto text-primary-medium mb-4" />
                  <h4 className="text-lg font-semibold text-primary-dark mb-2">Drag & Drop or Click to Upload</h4>
                  <p className="text-[#8b7b6b] text-sm mb-4">Supports CSV, Excel (.xlsx, .xls) files</p>
                  <span className="btn btn-secondary py-2.5 px-5">Choose File</span>
                </label>
              </div>

              <div className="mt-6 p-4 bg-bg-card rounded-xl">
                <h4 className="font-semibold text-primary-dark mb-3">File Format Guide</h4>
                <p className="text-sm text-[#5a4a3a] mb-3">Your file should have the following columns:</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#d4c4b4]">
                        <th className="text-left py-2 px-3 font-semibold">Column</th>
                        <th className="text-left py-2 px-3 font-semibold">Description</th>
                        <th className="text-left py-2 px-3 font-semibold">Example</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#5a4a3a]">
                      <tr className="border-b border-[#d4c4b4]/50"><td className="py-2 px-3">Question</td><td className="py-2 px-3">The question text</td><td className="py-2 px-3">What is 2+2?</td></tr>
                      <tr className="border-b border-[#d4c4b4]/50"><td className="py-2 px-3">Option A</td><td className="py-2 px-3">First option</td><td className="py-2 px-3">3</td></tr>
                      <tr className="border-b border-[#d4c4b4]/50"><td className="py-2 px-3">Option B</td><td className="py-2 px-3">Second option</td><td className="py-2 px-3">4</td></tr>
                      <tr className="border-b border-[#d4c4b4]/50"><td className="py-2 px-3">Option C</td><td className="py-2 px-3">Third option</td><td className="py-2 px-3">5</td></tr>
                      <tr className="border-b border-[#d4c4b4]/50"><td className="py-2 px-3">Option D</td><td className="py-2 px-3">Fourth option</td><td className="py-2 px-3">6</td></tr>
                      <tr className="border-b border-[#d4c4b4]/50"><td className="py-2 px-3">Answer</td><td className="py-2 px-3">Correct option (A/B/C/D)</td><td className="py-2 px-3">B</td></tr>
                      <tr className="border-b border-[#d4c4b4]/50"><td className="py-2 px-3">Subject</td><td className="py-2 px-3">Subject name</td><td className="py-2 px-3">Mathematics</td></tr>
                      <tr><td className="py-2 px-3">Difficulty</td><td className="py-2 px-3">Easy/Medium/Hard</td><td className="py-2 px-3">Easy</td></tr>
                    </tbody>
                  </table>
                </div>
                <button className="btn btn-secondary mt-4 py-2 px-4 text-sm">
                  <Download size={16} />
                  Download Sample Template
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="xl:sticky xl:top-24 space-y-6">
          <div className="bg-gradient-to-br from-primary-dark to-primary-medium rounded-2xl p-6 text-bg-card">
            <h3 className="text-xl font-poppins font-semibold mb-5">Paper Summary</h3>
            
            {[
              { label: 'Exam Type', value: examType, highlight: true },
              { label: 'Total Questions', value: paperQuestions.length },
              { label: 'Total Marks', value: calculateTotalMarks() },
              { label: 'Duration', value: `${paperSettings.duration} mins` },
              { label: 'Negative Marking', value: paperSettings.negativeMarking ? `-${paperSettings.negativeMarkValue}` : 'No' },
            ].map(({ label, value, highlight }) => (
              <div key={label} className="flex justify-between items-center py-3 border-b border-white/15">
                <span className="text-sm opacity-85">{label}</span>
                {highlight ? (
                  <span className="bg-primary-gold text-primary-dark px-3 py-1 rounded-full text-xs font-semibold">{value}</span>
                ) : (
                  <span className="font-semibold">{value}</span>
                )}
              </div>
            ))}

            {paperQuestions.length > 0 && (
              <>
                <div className="mt-5 pt-4 border-t border-white/20">
                  <h4 className="text-sm font-poppins mb-3 opacity-90">By Subject</h4>
                  {examConfigs[examType].subjects.map(subject => {
                    const count = getSubjectCount(subject);
                    if (count === 0) return null;
                    return (
                      <div key={subject} className="flex justify-between py-1.5 text-sm">
                        <span className="opacity-85">{subject}</span>
                        <span>{count} Q</span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <h4 className="text-sm font-poppins mb-3 opacity-90">By Difficulty</h4>
                  <div className="flex gap-3">
                    {difficulties.map(diff => {
                      const count = getDifficultyCount(diff);
                      return (
                        <div key={diff} className={`flex-1 text-center p-2 rounded-lg ${
                          diff === 'Easy' ? 'bg-green-500/20' : diff === 'Medium' ? 'bg-orange-500/20' : 'bg-red-500/20'
                        }`}>
                          <span className="block text-lg font-bold">{count}</span>
                          <span className="text-[10px] uppercase opacity-80">{diff}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div className="mt-6 space-y-3">
              <button 
                className="btn w-full py-4 bg-primary-gold text-primary-dark hover:bg-[#e5b85c] disabled:opacity-50 disabled:cursor-not-allowed" 
                onClick={handleGeneratePaper}
                disabled={paperQuestions.length === 0}
              >
                <Save size={18} />
                Save Paper
              </button>
              <button 
                className="btn btn-secondary w-full py-4 bg-white/20 border-transparent text-white hover:bg-white/30 disabled:opacity-50"
                onClick={() => setShowPreviewModal(true)}
                disabled={paperQuestions.length === 0}
              >
                <Eye size={18} />
                Preview Paper
              </button>
            </div>
          </div>

          {/* Quick Add */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h4 className="font-semibold text-primary-dark mb-3">Quick Actions</h4>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-bg-card hover:bg-bg-card-hover transition-colors text-left" onClick={() => { setActiveTab('questions'); openQuestionModal(); }}>
                <Plus size={18} className="text-primary-medium" />
                <span className="text-sm text-primary-dark">Add New Question</span>
                <ChevronRight size={16} className="ml-auto text-[#8b7b6b]" />
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-bg-card hover:bg-bg-card-hover transition-colors text-left" onClick={() => setActiveTab('upload')}>
                <Upload size={18} className="text-primary-medium" />
                <span className="text-sm text-primary-dark">Import from File</span>
                <ChevronRight size={16} className="ml-auto text-[#8b7b6b]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Papers Table */}
      <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
        <div className="flex items-center justify-between mb-5">
          <h3 className="flex items-center gap-2.5 text-lg font-poppins font-semibold text-primary-dark">
            <Clock size={20} className="text-primary-medium" />
            Saved Papers
          </h3>
          <button className="btn btn-secondary py-2 px-4 text-sm">
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
        
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Paper Title</th>
                <th>Exam Type</th>
                <th>Questions</th>
                <th>Date Created</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {generatedPapers.map((paper) => (
                <tr key={paper.id}>
                  <td className="flex items-center gap-2.5 font-medium">
                    <FileText size={18} className="text-primary-medium" />
                    {paper.title}
                  </td>
                  <td>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      paper.examType === 'NEET' ? 'bg-blue-500/15 text-blue-600' :
                      paper.examType === 'JEE' ? 'bg-purple-500/15 text-purple-600' :
                      'bg-orange-500/15 text-orange-600'
                    }`}>{paper.examType}</span>
                  </td>
                  <td>{paper.questions}</td>
                  <td>{paper.date}</td>
                  <td>
                    <span className={`badge ${paper.status === 'Published' ? 'badge-success' : 'badge-warning'}`}>
                      {paper.status === 'Published' && <CheckCircle size={12} className="mr-1" />}
                      {paper.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="action-btn edit"><Eye size={16} /></button>
                      <button className="action-btn bg-primary-medium/10 text-primary-medium hover:bg-primary-medium hover:text-white"><Download size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Question Modal */}
      {showQuestionModal && (
        <div className="modal-overlay" onClick={closeQuestionModal}>
          <div className="modal-content max-w-[800px]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{editingQuestionIndex !== null ? 'Edit Question' : 'Add New Question'}</h2>
              <button className="modal-close" onClick={closeQuestionModal}><X size={24} /></button>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="form-label">Question *</label>
                <textarea
                  className="form-input resize-y min-h-[100px]"
                  placeholder="Enter your MCQ question here..."
                  value={questionForm.question}
                  onChange={(e) => setQuestionForm({ ...questionForm, question: e.target.value })}
                />
              </div>

              <div>
                <label className="form-label">Options * (Click letter to mark as correct answer)</label>
                <div className="space-y-3">
                  {questionForm.options.map((option, index) => (
                    <div key={index} className="flex gap-3 items-center">
                      <button
                        type="button"
                        onClick={() => setQuestionForm({ ...questionForm, correctAnswer: index })}
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all flex-shrink-0 ${
                          questionForm.correctAnswer === index 
                            ? 'bg-green-500 border-green-500 text-white' 
                            : 'border-[#d4c4b4] text-[#5a4a3a] hover:border-green-500'
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </button>
                      <input
                        type="text"
                        className="form-input flex-1"
                        placeholder={`Option ${String.fromCharCode(65 + index)}`}
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                      />
                      {questionForm.correctAnswer === index && (
                        <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="form-label">Subject</label>
                  <select className="form-select" value={questionForm.subject} onChange={(e) => setQuestionForm({ ...questionForm, subject: e.target.value, chapter: '' })}>
                    {examConfigs[examType].subjects.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Chapter</label>
                  <select className="form-select" value={questionForm.chapter} onChange={(e) => setQuestionForm({ ...questionForm, chapter: e.target.value })}>
                    <option value="">Select</option>
                    {(chapters[questionForm.subject] || []).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Difficulty</label>
                  <select className="form-select" value={questionForm.difficulty} onChange={(e) => setQuestionForm({ ...questionForm, difficulty: e.target.value })}>
                    {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Marks</label>
                  <input type="number" className="form-input" value={questionForm.marks} onChange={(e) => setQuestionForm({ ...questionForm, marks: parseInt(e.target.value) })} min="1" />
                </div>
              </div>

              <div>
                <label className="form-label">Explanation (Optional - for answer key)</label>
                <textarea
                  className="form-input resize-y min-h-[80px]"
                  placeholder="Explain why this answer is correct..."
                  value={questionForm.explanation}
                  onChange={(e) => setQuestionForm({ ...questionForm, explanation: e.target.value })}
                />
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-[#d4c4b4]">
                <button className="btn btn-secondary" onClick={closeQuestionModal}>Cancel</button>
                <button className="btn btn-primary" onClick={handleSaveQuestion}>
                  <Save size={18} />
                  {editingQuestionIndex !== null ? 'Update Question' : 'Add Question'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreviewModal && (
        <div className="modal-overlay" onClick={() => setShowPreviewModal(false)}>
          <div className="modal-content max-w-[900px] max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Paper Preview</h2>
              <button className="modal-close" onClick={() => setShowPreviewModal(false)}><X size={24} /></button>
            </div>
            
            <div className="bg-white border border-[#d4c4b4] rounded-xl p-6 mb-4">
              <div className="text-center mb-6 pb-4 border-b border-[#d4c4b4]">
                <h2 className="text-2xl font-cinzel font-bold text-primary-dark mb-1">{paperSettings.title || `${examType} Mock Test`}</h2>
                <p className="text-[#8b7b6b]">Total Questions: {paperQuestions.length} | Total Marks: {calculateTotalMarks()} | Duration: {paperSettings.duration} mins</p>
                {paperSettings.negativeMarking && <p className="text-red-500 text-sm mt-1">Negative Marking: -{paperSettings.negativeMarkValue} for wrong answer</p>}
              </div>
              
              <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2">
                {paperQuestions.map((q, index) => (
                  <div key={q.id} className="pb-4 border-b border-[#d4c4b4] last:border-b-0">
                    <div className="flex gap-3 mb-3">
                      <span className="font-bold text-primary-dark">Q{index + 1}.</span>
                      <div className="flex-1">
                        <p className="text-primary-dark mb-3">{q.question}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, optIndex) => (
                            <div key={optIndex} className={`flex items-center gap-2 p-2.5 rounded-lg ${
                              paperSettings.showAnswers && optIndex === q.correctAnswer 
                                ? 'bg-green-500/10 border border-green-500' 
                                : 'bg-bg-card'
                            }`}>
                              <span className="w-6 h-6 rounded-full bg-primary-medium/20 flex items-center justify-center text-xs font-bold text-primary-dark">
                                {String.fromCharCode(65 + optIndex)}
                              </span>
                              <span className="text-sm">{opt}</span>
                              {paperSettings.showAnswers && optIndex === q.correctAnswer && <CheckCircle size={14} className="text-green-500 ml-auto" />}
                            </div>
                          ))}
                        </div>
                        {paperSettings.showAnswers && q.explanation && (
                          <p className="mt-2 text-sm text-green-700 bg-green-50 p-2 rounded-lg">
                            <strong>Explanation:</strong> {q.explanation}
                          </p>
                        )}
                      </div>
                      <span className="text-xs text-[#8b7b6b] whitespace-nowrap">[{q.marks} marks]</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button className="btn btn-secondary" onClick={() => setShowPreviewModal(false)}>Close</button>
              <button className="btn btn-primary">
                <Download size={18} />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaperGenerator;
