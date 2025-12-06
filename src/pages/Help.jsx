import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, Mail, Phone, MessageCircle, BookOpen, FileText, Users, Settings, Shield } from 'lucide-react';

const Help = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const categories = [
    { id: 'getting-started', icon: BookOpen, title: 'Getting Started', description: 'Learn the basics of the platform' },
    { id: 'paper-generation', icon: FileText, title: 'Paper Generation', description: 'Create NEET, JEE and custom papers' },
    { id: 'student-management', icon: Users, title: 'Student Management', description: 'Manage student enrollments and progress' },
    { id: 'settings-security', icon: Settings, title: 'Settings & Security', description: 'Configure your platform settings' },
    { id: 'access-control', icon: Shield, title: 'Access Control', description: 'Manage roles and permissions' },
  ];

  const faqs = [
    { id: 1, question: 'How do I create my first test paper?', answer: 'Navigate to the Paper Generator from the sidebar. Select your exam type (NEET, JEE, etc.), configure the settings like duration and marks, distribute questions by difficulty and subject, then click "Generate Paper". Your paper will be saved and can be scheduled for students.' },
    { id: 2, question: 'Can I use the same question bank for NEET and JEE papers?', answer: 'Yes! When adding questions to the Question Bank, you can tag them for multiple exam types. Questions tagged with both NEET and JEE will be available when generating papers for either exam.' },
    { id: 3, question: 'How does the difficulty distribution work?', answer: 'When generating papers, you can specify how many easy, medium, and hard questions you want from each subject. The system will randomly select questions matching your criteria from the Question Bank.' },
    { id: 4, question: 'How do I import students in bulk?', answer: 'Go to the Students page and click the "Import" button. You can upload a CSV file with student details including name, email, phone, and batch. Download the sample template to see the required format.' },
    { id: 5, question: 'What are the different admin roles available?', answer: 'The platform includes several predefined roles: Super Admin (full access), Admin (most permissions except creating other admins), Content Manager (manages questions and papers), Test Manager (manages tests and schedules), and View Only (read-only access).' },
    { id: 6, question: 'How do I add questions to the Question Bank?', answer: 'Navigate to Question Bank and click "Add Question". Enter the question text, four options, mark the correct answer, and tag it with subject, chapter, difficulty, and applicable exams. You can also import questions in bulk using a CSV file.' },
  ];

  const filteredFaqs = faqs.filter(faq => faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || faq.answer.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl text-primary-dark mb-3">Help & Support</h1>
        <p className="text-[#8b7b6b] text-lg mb-7">Find answers to common questions and get help with the platform</p>
        <div className="max-w-lg mx-auto search-box shadow-lg py-4 px-6 rounded-full">
          <Search size={20} />
          <input type="text" placeholder="Search for help topics..." className="text-base" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mb-12">
        {categories.map(category => (
          <div key={category.id} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-medium/10 to-primary-medium/20 flex items-center justify-center">
              <category.icon size={28} className="text-primary-medium" />
            </div>
            <h3 className="font-poppins font-semibold text-primary-dark text-sm mb-1.5">{category.title}</h3>
            <p className="text-xs text-[#8b7b6b]">{category.description}</p>
          </div>
        ))}
      </div>

      {/* FAQs */}
      <div className="mb-12">
        <h2 className="text-2xl text-primary-dark mb-6">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {filteredFaqs.map(faq => (
            <div key={faq.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)} className={`flex items-center gap-4 w-full p-5 text-left text-[15px] font-medium text-primary-dark hover:bg-bg-card transition-colors ${openFaq === faq.id ? 'bg-bg-card border-b border-[#d4c4b4]' : ''}`}>
                <HelpCircle size={20} className="text-primary-medium flex-shrink-0" />
                <span className="flex-1">{faq.question}</span>
                {openFaq === faq.id ? <ChevronUp size={20} className="text-[#8b7b6b] flex-shrink-0" /> : <ChevronDown size={20} className="text-[#8b7b6b] flex-shrink-0" />}
              </button>
              {openFaq === faq.id && (
                <div className="px-5 py-5 pl-14">
                  <p className="text-sm text-[#5a4a3a] leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
          {filteredFaqs.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl">
              <HelpCircle size={48} className="mx-auto text-[#8b7b6b] mb-4" />
              <h3 className="text-lg font-poppins text-primary-dark mb-2">No Results Found</h3>
              <p className="text-[#8b7b6b] text-sm">Try different keywords or contact support</p>
            </div>
          )}
        </div>
      </div>

      {/* Support Section */}
      <div className="text-center p-10 md:p-12 bg-gradient-to-br from-primary-dark to-primary-medium rounded-2xl text-white">
        <h2 className="text-2xl mb-2">Need More Help?</h2>
        <p className="opacity-90 mb-9">Our support team is here to assist you</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Mail, title: 'Email Support', desc: 'Get help via email within 24 hours', action: 'support@prepmaster.com', href: 'mailto:support@prepmaster.com' },
            { icon: Phone, title: 'Phone Support', desc: 'Call us Monday to Saturday, 9 AM - 6 PM', action: '+91 98765 43210', href: 'tel:+919876543210' },
            { icon: MessageCircle, title: 'Live Chat', desc: 'Chat with our support team in real-time', action: 'Start Chat', isButton: true },
          ].map(item => (
            <div key={item.title} className="bg-white/10 backdrop-blur-sm rounded-xl p-7 hover:bg-white/15 transition-colors">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                <item.icon size={28} />
              </div>
              <h3 className="font-poppins font-semibold mb-2">{item.title}</h3>
              <p className="text-sm opacity-85 mb-5">{item.desc}</p>
              {item.isButton ? (
                <button className="btn bg-white text-primary-dark hover:bg-bg-card px-5 py-2.5 text-sm">{item.action}</button>
              ) : (
                <a href={item.href} className="btn bg-white/20 border-transparent text-white hover:bg-white/30 px-5 py-2.5 text-sm">{item.action}</a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Help;
