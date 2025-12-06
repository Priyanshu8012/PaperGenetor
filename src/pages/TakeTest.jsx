import { useState, useEffect } from 'react';
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Flag, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Award,
  BarChart3,
  Target,
  BookOpen,
  RefreshCw
} from 'lucide-react';

const TakeTest = () => {
  const [testState, setTestState] = useState('intro'); // intro, testing, result
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Sample test data - in production, this would come from API
  const testData = {
    id: 1,
    title: 'NEET Physics Mock Test',
    duration: 30, // minutes
    totalMarks: 160,
    marksPerQuestion: 4,
    negativeMarking: 1,
    questions: [
      {
        id: 1,
        question: 'A ball is thrown vertically upward with a velocity of 20 m/s from the top of a building. The height of the building is 25 m. How long will it take for the ball to reach the ground? (Take g = 10 m/s²)',
        options: ['5 s', '3 s', '4 s', '2.5 s'],
        correctAnswer: 0,
        subject: 'Physics',
        chapter: 'Kinematics',
        explanation: 'Using kinematic equations, the ball first goes up, stops, then falls down. Total time = time to go up + time to fall from max height to ground.'
      },
      {
        id: 2,
        question: 'The SI unit of electric current is:',
        options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
        correctAnswer: 1,
        subject: 'Physics',
        chapter: 'Current Electricity',
        explanation: 'Ampere (A) is the SI unit of electric current, named after André-Marie Ampère.'
      },
      {
        id: 3,
        question: 'Which of the following is a vector quantity?',
        options: ['Speed', 'Distance', 'Velocity', 'Time'],
        correctAnswer: 2,
        subject: 'Physics',
        chapter: 'Kinematics',
        explanation: 'Velocity is a vector quantity as it has both magnitude and direction. Speed, distance, and time are scalar quantities.'
      },
      {
        id: 4,
        question: 'The phenomenon of splitting of white light into its constituent colors is called:',
        options: ['Reflection', 'Refraction', 'Dispersion', 'Diffraction'],
        correctAnswer: 2,
        subject: 'Physics',
        chapter: 'Optics',
        explanation: 'Dispersion is the phenomenon where white light splits into its component colors (VIBGYOR) when passing through a prism.'
      },
      {
        id: 5,
        question: 'The force between two parallel conductors carrying current in the same direction is:',
        options: ['Attractive', 'Repulsive', 'Zero', 'Perpendicular to the conductors'],
        correctAnswer: 0,
        subject: 'Physics',
        chapter: 'Magnetism',
        explanation: 'When two parallel conductors carry current in the same direction, they experience an attractive force between them.'
      },
      {
        id: 6,
        question: 'The escape velocity from Earth is approximately:',
        options: ['8 km/s', '11.2 km/s', '15 km/s', '7.9 km/s'],
        correctAnswer: 1,
        subject: 'Physics',
        chapter: 'Gravitation',
        explanation: 'The escape velocity from Earth\'s surface is approximately 11.2 km/s or about 40,320 km/h.'
      },
      {
        id: 7,
        question: 'In a transformer, the ratio of secondary voltage to primary voltage is equal to:',
        options: ['Ratio of number of turns in primary to secondary', 'Ratio of number of turns in secondary to primary', 'Square of the ratio of turns', 'Inverse square of the ratio of turns'],
        correctAnswer: 1,
        subject: 'Physics',
        chapter: 'Electromagnetic Induction',
        explanation: 'In a transformer, Vs/Vp = Ns/Np, where V is voltage and N is number of turns.'
      },
      {
        id: 8,
        question: 'The dimensional formula for Planck\'s constant is:',
        options: ['[ML²T⁻¹]', '[ML²T⁻²]', '[MLT⁻¹]', '[M²L²T⁻¹]'],
        correctAnswer: 0,
        subject: 'Physics',
        chapter: 'Modern Physics',
        explanation: 'Planck\'s constant h has dimensions of energy × time = [ML²T⁻²] × [T] = [ML²T⁻¹]'
      },
      {
        id: 9,
        question: 'The work done in moving a charge q through a potential difference V is:',
        options: ['qV', 'q/V', 'V/q', 'q²V'],
        correctAnswer: 0,
        subject: 'Physics',
        chapter: 'Electrostatics',
        explanation: 'Work done W = qV, where q is the charge and V is the potential difference.'
      },
      {
        id: 10,
        question: 'The phenomenon of total internal reflection is used in:',
        options: ['Telescope', 'Microscope', 'Optical fiber', 'Camera'],
        correctAnswer: 2,
        subject: 'Physics',
        chapter: 'Optics',
        explanation: 'Optical fibers use total internal reflection to transmit light signals over long distances with minimal loss.'
      }
    ]
  };

  // Timer effect
  useEffect(() => {
    if (testState !== 'testing' || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [testState, timeLeft]);

  const startTest = () => {
    setTestState('testing');
    setTimeLeft(testData.duration * 60);
    setAnswers({});
    setFlagged(new Set());
    setCurrentQuestion(0);
  };

  const handleAnswer = (optionIndex) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: optionIndex }));
  };

  const toggleFlag = () => {
    setFlagged(prev => {
      const newSet = new Set(prev);
      if (newSet.has(currentQuestion)) {
        newSet.delete(currentQuestion);
      } else {
        newSet.add(currentQuestion);
      }
      return newSet;
    });
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < testData.questions.length) {
      if (!window.confirm(`You have ${testData.questions.length - Object.keys(answers).length} unanswered questions. Are you sure you want to submit?`)) {
        return;
      }
    }
    setTestState('result');
    setShowResult(true);
  };

  const calculateResult = () => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;

    testData.questions.forEach((q, index) => {
      if (answers[index] === undefined) {
        unanswered++;
      } else if (answers[index] === q.correctAnswer) {
        correct++;
      } else {
        wrong++;
      }
    });

    const obtainedMarks = (correct * testData.marksPerQuestion) - (wrong * testData.negativeMarking);
    const percentage = ((obtainedMarks / testData.totalMarks) * 100).toFixed(1);

    return { correct, wrong, unanswered, obtainedMarks: Math.max(0, obtainedMarks), percentage };
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getQuestionStatus = (index) => {
    if (answers[index] !== undefined) return 'answered';
    if (flagged.has(index)) return 'flagged';
    return 'unanswered';
  };

  const result = testState === 'result' ? calculateResult() : null;

  // Test Intro Screen
  if (testState === 'intro') {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-primary-medium to-primary-dark p-8 text-white text-center">
            <BookOpen size={48} className="mx-auto mb-4" />
            <h1 className="text-3xl font-cinzel font-bold mb-2">{testData.title}</h1>
            <p className="opacity-90">Practice Test for NEET Preparation</p>
          </div>
          
          <div className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Questions', value: testData.questions.length, icon: BookOpen },
                { label: 'Duration', value: `${testData.duration} mins`, icon: Clock },
                { label: 'Total Marks', value: testData.totalMarks, icon: Target },
                { label: 'Negative', value: `-${testData.negativeMarking}`, icon: AlertCircle },
              ].map((item, i) => (
                <div key={i} className="bg-bg-card rounded-xl p-4 text-center">
                  <item.icon size={24} className="mx-auto text-primary-medium mb-2" />
                  <span className="block text-2xl font-bold text-primary-dark">{item.value}</span>
                  <span className="text-xs text-[#8b7b6b]">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="bg-bg-card rounded-xl p-5 mb-8">
              <h3 className="font-semibold text-primary-dark mb-3">Test Instructions:</h3>
              <ul className="space-y-2 text-sm text-[#5a4a3a]">
                <li className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />Each correct answer carries {testData.marksPerQuestion} marks</li>
                <li className="flex items-start gap-2"><XCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />Each wrong answer deducts {testData.negativeMarking} mark(s)</li>
                <li className="flex items-start gap-2"><AlertCircle size={16} className="text-orange-500 mt-0.5 flex-shrink-0" />Unanswered questions carry no marks</li>
                <li className="flex items-start gap-2"><Flag size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />You can flag questions to review later</li>
                <li className="flex items-start gap-2"><Clock size={16} className="text-primary-medium mt-0.5 flex-shrink-0" />Test will auto-submit when time runs out</li>
              </ul>
            </div>

            <button onClick={startTest} className="btn btn-primary w-full py-4 text-lg">
              Start Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  if (testState === 'result') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className={`p-8 text-white text-center ${
            result.percentage >= 70 ? 'bg-gradient-to-r from-green-500 to-green-600' :
            result.percentage >= 40 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
            'bg-gradient-to-r from-red-500 to-red-600'
          }`}>
            <Award size={64} className="mx-auto mb-4" />
            <h1 className="text-4xl font-bold mb-2">Test Completed!</h1>
            <p className="text-xl opacity-90">{testData.title}</p>
          </div>
          
          <div className="p-8">
            {/* Score Card */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-br from-primary-dark to-primary-medium text-white rounded-xl p-5 text-center">
                <span className="block text-4xl font-bold">{result.obtainedMarks}</span>
                <span className="text-sm opacity-85">Marks Obtained</span>
                <span className="block text-xs opacity-70 mt-1">out of {testData.totalMarks}</span>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-5 text-center">
                <span className="block text-4xl font-bold">{result.percentage}%</span>
                <span className="text-sm opacity-85">Percentage</span>
              </div>
              <div className="bg-green-500 text-white rounded-xl p-5 text-center">
                <span className="block text-4xl font-bold">{result.correct}</span>
                <span className="text-sm opacity-85">Correct</span>
              </div>
              <div className="bg-red-500 text-white rounded-xl p-5 text-center">
                <span className="block text-4xl font-bold">{result.wrong}</span>
                <span className="text-sm opacity-85">Wrong</span>
              </div>
            </div>

            {/* Detailed Analysis */}
            <div className="mb-8">
              <h3 className="font-semibold text-primary-dark mb-4 flex items-center gap-2">
                <BarChart3 size={20} />
                Question-wise Analysis
              </h3>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {testData.questions.map((q, index) => {
                  const userAnswer = answers[index];
                  const isCorrect = userAnswer === q.correctAnswer;
                  const isUnanswered = userAnswer === undefined;
                  
                  return (
                    <div key={q.id} className={`p-4 rounded-xl border-2 ${
                      isUnanswered ? 'border-gray-300 bg-gray-50' :
                      isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${
                          isUnanswered ? 'bg-gray-400' : isCorrect ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-primary-dark font-medium mb-3">{q.question}</p>
                          <div className="grid grid-cols-2 gap-2 mb-3">
                            {q.options.map((opt, optIndex) => (
                              <div key={optIndex} className={`flex items-center gap-2 p-2 rounded-lg text-xs ${
                                optIndex === q.correctAnswer ? 'bg-green-500/20 border border-green-500' :
                                optIndex === userAnswer && !isCorrect ? 'bg-red-500/20 border border-red-500' :
                                'bg-white border border-gray-200'
                              }`}>
                                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                  optIndex === q.correctAnswer ? 'bg-green-500 text-white' :
                                  optIndex === userAnswer && !isCorrect ? 'bg-red-500 text-white' :
                                  'bg-gray-200 text-gray-600'
                                }`}>
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                                <span className="truncate">{opt}</span>
                                {optIndex === q.correctAnswer && <CheckCircle size={12} className="text-green-500 ml-auto flex-shrink-0" />}
                                {optIndex === userAnswer && !isCorrect && <XCircle size={12} className="text-red-500 ml-auto flex-shrink-0" />}
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${
                              isUnanswered ? 'bg-gray-200 text-gray-600' :
                              isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                              {isUnanswered ? 'Not Attempted' : isCorrect ? `+${testData.marksPerQuestion} marks` : `-${testData.negativeMarking} mark`}
                            </span>
                            <span className="text-xs text-[#8b7b6b]">{q.subject} • {q.chapter}</span>
                          </div>
                          {q.explanation && (
                            <div className="mt-2 p-2 bg-blue-50 rounded-lg text-xs text-blue-700">
                              <strong>Explanation:</strong> {q.explanation}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => { setTestState('intro'); setShowResult(false); }} className="btn btn-secondary flex-1">
                <RefreshCw size={18} />
                Retake Test
              </button>
              <button className="btn btn-primary flex-1">
                View All Tests
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Test Taking Screen
  const question = testData.questions[currentQuestion];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-semibold text-primary-dark">{testData.title}</h2>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-lg font-bold ${
          timeLeft < 60 ? 'bg-red-500 text-white animate-pulse' :
          timeLeft < 300 ? 'bg-orange-500 text-white' :
          'bg-primary-medium text-white'
        }`}>
          <Clock size={20} />
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
        {/* Question Panel */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="bg-primary-dark text-white px-4 py-2 rounded-full font-bold">
                Q {currentQuestion + 1}/{testData.questions.length}
              </span>
              <span className="text-sm text-[#8b7b6b]">{question.subject} • {question.chapter}</span>
            </div>
            <button 
              onClick={toggleFlag}
              className={`p-2 rounded-lg transition-colors ${
                flagged.has(currentQuestion) ? 'bg-orange-500 text-white' : 'bg-bg-card text-[#8b7b6b] hover:bg-orange-100'
              }`}
            >
              <Flag size={20} />
            </button>
          </div>

          <div className="mb-6">
            <p className="text-lg text-primary-dark leading-relaxed">{question.question}</p>
          </div>

          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                  answers[currentQuestion] === index
                    ? 'border-primary-medium bg-primary-medium/10'
                    : 'border-[#d4c4b4] hover:border-primary-light hover:bg-bg-card'
                }`}
              >
                <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  answers[currentQuestion] === index
                    ? 'bg-primary-medium text-white'
                    : 'bg-bg-card text-primary-dark'
                }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {answers[currentQuestion] === index && <CheckCircle size={20} className="text-primary-medium" />}
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-[#d4c4b4]">
            <button
              onClick={() => setCurrentQuestion(prev => prev - 1)}
              disabled={currentQuestion === 0}
              className="btn btn-secondary py-2.5 px-4 disabled:opacity-50"
            >
              <ChevronLeft size={18} />
              Previous
            </button>
            
            <button
              onClick={() => setAnswers(prev => { const newAnswers = { ...prev }; delete newAnswers[currentQuestion]; return newAnswers; })}
              className="btn btn-secondary py-2.5 px-4"
            >
              Clear Response
            </button>

            {currentQuestion === testData.questions.length - 1 ? (
              <button onClick={handleSubmit} className="btn btn-primary py-2.5 px-6 bg-green-500 hover:bg-green-600">
                Submit Test
              </button>
            ) : (
              <button
                onClick={() => setCurrentQuestion(prev => prev + 1)}
                className="btn btn-primary py-2.5 px-4"
              >
                Next
                <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="font-semibold text-primary-dark mb-4">Question Palette</h3>
          
          <div className="grid grid-cols-5 gap-2 mb-6">
            {testData.questions.map((_, index) => {
              const status = getQuestionStatus(index);
              return (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-10 h-10 rounded-lg font-semibold text-sm transition-all ${
                    currentQuestion === index ? 'ring-2 ring-primary-dark ring-offset-2' : ''
                  } ${
                    status === 'answered' ? 'bg-green-500 text-white' :
                    status === 'flagged' ? 'bg-orange-500 text-white' :
                    'bg-bg-card text-primary-dark hover:bg-bg-card-hover'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-green-500 rounded"></span>
              <span>Answered ({Object.keys(answers).length})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-orange-500 rounded"></span>
              <span>Marked for Review ({flagged.size})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 bg-bg-card border border-[#d4c4b4] rounded"></span>
              <span>Not Answered ({testData.questions.length - Object.keys(answers).length})</span>
            </div>
          </div>

          <button onClick={handleSubmit} className="btn btn-primary w-full mt-6 py-3">
            Submit Test
          </button>
        </div>
      </div>
    </div>
  );
};

export default TakeTest;



