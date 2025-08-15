import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Trophy, Users, BarChart3, Star, TrendingUp } from 'lucide-react';
import TypewriterEffect from '../components/TypewriterEffect';

interface HomeProps {
  isDarkMode: boolean;
}

const Home: React.FC<HomeProps> = ({ isDarkMode }) => {
  const speakSection = (sectionName: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(sectionName);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const sections = [
    {
      title: 'Problems',
      description: 'Solve coding challenges from easy to hard difficulty',
      icon: BookOpen,
      path: '/problems',
      color: 'from-blue-500 to-blue-600',
      stats: '1,200+ Problems',
    },
    {
      title: 'Contests',
      description: 'Participate in weekly coding contests',
      icon: Trophy,
      path: '/contests',
      color: 'from-yellow-500 to-orange-500',
      stats: 'Weekly Contests',
    },
    {
      title: 'Interview Prep',
      description: 'Prepare for technical interviews with curated problems',
      icon: Users,
      path: '/interview-prep',
      color: 'from-green-500 to-emerald-500',
      stats: '500+ Questions',
    },
    {
      title: 'Leaderboard',
      description: 'Track your progress and compete with others',
      icon: BarChart3,
      path: '/leaderboard',
      color: 'from-purple-500 to-indigo-500',
      stats: 'Global Ranking',
    },
  ];

  const stats = [
    { label: 'Active Users', value: '50,000+', icon: Users },
    { label: 'Problems Solved', value: '2.1M+', icon: Star },
    { label: 'Success Rate', value: '89%', icon: TrendingUp },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-blue-900' : 'bg-gradient-to-r from-[#2A7B9B] via-[#57C785] to-[#171607]'}`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className={`text-4xl md:text-6xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
              Master <span className="text-blue-600">Coding</span> Skills
            </h1>
  <div
 className={`
  text-2xl sm:text-3xl lg:text-4xl
  font-bold tracking-normal
  mb-6 max-w-4xl mx-auto
  bg-black p-6 rounded-xl
  text-white
  border border-gray-700
  transition-all duration-300 ease-in-out
  hover:bg-gray-900
  hover:scale-[1.02]
  hover:shadow-lg
  hover:border-gray-600
  relative
  after:content-['']
  after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5
  after:bg-gradient-to-r after:from-blue-400 after:to-purple-500
  after:opacity-0 hover:after:opacity-100
  after:transition-opacity after:duration-500
  before:content-['']
  before:absolute before:-right-4 before:top-1/2 before:-translate-y-1/2
  before:h-2 before:w-2 before:rounded-full before:bg-blue-400
  before:opacity-0 hover:before:opacity-100
  before:animate-pulse
`}>
  <TypewriterEffect
    text="Enhance your programming skills with our comprehensive platform featuring coding challenges, contests, and interview preparation."
    speed={50}
  />


</div>


            <Link
  to="/problems"
  className="relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-[1.03] shadow-xl hover:shadow-2xl active:scale-100 group overflow-hidden"
>
  {/* Shine effect */}
  <span className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/30 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-x-full group-hover:translate-x-0" />
  
  {/* Button text */}
  <span className="relative transition-all duration-300 group-hover:tracking-wider">
    Start Coding
  </span>
  
  {/* Arrow icon */}
  <svg 
    className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" 
    fill="none" 
    stroke="currentColor" 
    viewBox="0 0 24 24" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
</Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-16 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 ${isDarkMode ? 'bg-blue-900' : 'bg-blue-100'} rounded-full`}>
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                  </div>
                  <h3 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>{stat.value}</h3>
                  <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className={`text-3xl md:text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
              Explore Our Platform
            </h2>
            <p className={`text-xl ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Choose your learning path and start improving your coding skills
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  onHoverStart={() => speakSection(section.title)}
                >
                  <Link
                    to={section.path}
                    className={`group block p-6 ${isDarkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white'} rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${section.color} flex items-center justify-center mb-4`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2 group-hover:text-blue-600 transition-colors duration-200`}>
                      {section.title}
                    </h3>
                    <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-3`}>{section.description}</p>
                    <div className="text-sm font-medium text-blue-600">{section.stats}</div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 ${isDarkMode ? 'bg-gradient-to-r from-blue-800 to-purple-800' : 'bg-gradient-to-r from-blue-600 to-purple-600'}`}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Coding Journey?
            </h2>
            <p className={`text-xl ${isDarkMode ? 'text-blue-200' : 'text-blue-100'} mb-8`}>
              Join thousands of developers improving their skills on our platform
            </p>
            <Link
              to="/problems"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105"
            >
              Get Started Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;