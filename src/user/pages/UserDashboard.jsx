import { 
  BookOpen, 
  FileText, 
  Trophy,
  TrendingUp,
  Clock,
  Target,
  Play,
  CheckCircle,
  Calendar
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const UserDashboard = () => {
  const { currentUser } = useAuth();
  
  const stats = [
    { 
      title: 'Tests Completed', 
      count: 12, 
      icon: CheckCircle, 
      gradient: 'from-pink-500 to-rose-600',
      trend: '+3 this week'
    },
    { 
      title: 'Average Score', 
      count: '78%', 
      icon: Trophy, 
      gradient: 'from-amber-500 to-orange-600',
      trend: '+5% improvement'
    },
    { 
      title: 'Hours Practiced', 
      count: 45, 
      icon: Clock, 
      gradient: 'from-emerald-500 to-teal-600',
      trend: '8h this week'
    },
    { 
      title: 'Rank', 
      count: '#15', 
      icon: Target, 
      gradient: 'from-purple-500 to-violet-600',
      trend: 'Out of 150 students'
    },
  ];

  const availableTests = [
    { id: 1, name: 'NEET Full Syllabus Mock', duration: '180 mins', questions: 180, difficulty: 'Hard' },
    { id: 2, name: 'Physics Practice Set', duration: '60 mins', questions: 45, difficulty: 'Medium' },
    { id: 3, name: 'Chemistry Weekly Test', duration: '45 mins', questions: 35, difficulty: 'Easy' },
  ];

  const recentResults = [
    { test: 'Biology Practice Test', score: 85, total: 100, date: 'Dec 5, 2025' },
    { test: 'Physics Mock Test', score: 72, total: 100, date: 'Dec 3, 2025' },
    { test: 'Chemistry Quiz', score: 90, total: 100, date: 'Dec 1, 2025' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Welcome, {currentUser?.name}! 👋
            </h1>
            <p className="text-[var(--text-muted)]">Ready to continue your learning journey?</p>
          </div>
          <Link 
            to="/user/tests" 
            className="btn py-2.5 px-5 text-white"
            style={{ background: 'linear-gradient(135deg, #f472b6, #fb7185)' }}
          >
            <Play size={16} />
            Start Test
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card group cursor-pointer">
            <div className={`absolute -inset-px bg-gradient-to-r ${stat.gradient} rounded-[1.5rem] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
            
            <div className="relative">
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={24} className="text-white" />
                </div>
              </div>
              
              <div className="mb-3">
                <h3 className="text-[var(--text-secondary)] text-sm font-medium mb-1">{stat.title}</h3>
                <span className="text-4xl font-bold text-white">{stat.count}</span>
              </div>
              
              <div className="flex items-center gap-2 text-xs text-pink-400">
                <TrendingUp size={12} />
                <span className="font-medium">{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Available Tests & Recent Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Tests */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText size={20} className="text-pink-400" />
              Available Tests
            </h3>
            <Link to="/user/tests" className="text-sm text-pink-400 hover:text-pink-300 font-medium">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {availableTests.map((test) => (
              <div 
                key={test.id} 
                className="flex items-center gap-4 p-4 rounded-xl bg-[var(--surface-dark)] border border-[var(--border)] hover:border-pink-500/30 transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-500/10 flex items-center justify-center">
                  <FileText size={20} className="text-pink-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate group-hover:text-pink-400 transition-colors">
                    {test.name}
                  </h4>
                  <div className="flex items-center gap-3 mt-1 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {test.duration}
                    </span>
                    <span>{test.questions} Qs</span>
                  </div>
                </div>
                <span className={`badge ${
                  test.difficulty === 'Easy' ? 'badge-success' : 
                  test.difficulty === 'Medium' ? 'badge-warning' : 'badge-error'
                }`}>
                  {test.difficulty}
                </span>
                <button 
                  className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 hover:bg-pink-500 hover:text-white transition-all"
                >
                  <Play size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Results */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Trophy size={20} className="text-amber-400" />
              Recent Results
            </h3>
            <Link to="/user/results" className="text-sm text-amber-400 hover:text-amber-300 font-medium">
              View All
            </Link>
          </div>
          
          <div className="space-y-4">
            {recentResults.map((result, index) => (
              <div 
                key={index} 
                className="flex items-center gap-4 p-4 rounded-xl bg-[var(--surface-dark)] border border-[var(--border)] hover:border-amber-500/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 flex items-center justify-center">
                  <Trophy size={20} className="text-amber-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">
                    {result.test}
                  </h4>
                  <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-muted)]">
                    <Calendar size={12} />
                    {result.date}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${
                    (result.score / result.total) >= 0.8 ? 'text-emerald-400' :
                    (result.score / result.total) >= 0.6 ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    {result.score}%
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">{result.score}/{result.total}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Study Progress */}
      <div className="mt-6 card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen size={20} className="text-emerald-400" />
            Study Progress
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { subject: 'Physics', progress: 75, color: 'emerald' },
            { subject: 'Chemistry', progress: 60, color: 'pink' },
            { subject: 'Biology', progress: 85, color: 'amber' },
          ].map((item, index) => (
            <div key={index} className="p-4 rounded-xl bg-[var(--surface-dark)] border border-[var(--border)]">
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-sm font-semibold text-white">{item.subject}</h4>
                <span className={`text-sm font-bold text-${item.color}-400`}>{item.progress}%</span>
              </div>
              <div className="h-2 bg-[var(--surface-light)] rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${
                    item.color === 'emerald' ? 'from-emerald-500 to-teal-500' :
                    item.color === 'pink' ? 'from-pink-500 to-rose-500' :
                    'from-amber-500 to-orange-500'
                  } rounded-full transition-all duration-500`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;

