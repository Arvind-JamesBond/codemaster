import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Database, Zap, BookOpen, CheckCircle } from 'lucide-react';

interface InterviewPrepProps {
  isDarkMode: boolean;
}

const InterviewPrep: React.FC<InterviewPrepProps> = ({ isDarkMode }) => {
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const categories = [
    {
      id: 'data-structures',
      icon: Code,
      title: 'Data Structures',
      description: 'Arrays, Linked Lists, Stacks, Queues, Trees, Graphs',
      problems: 150,
      color: 'from-blue-500 to-blue-600',
      problemList: [
        { id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Array', time: '15 min' },
        { id: 2, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', time: '20 min' },
        { id: 3, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List', time: '25 min' },
        { id: 4, title: 'Binary Tree Inorder Traversal', difficulty: 'Medium', topic: 'Tree', time: '30 min' },
        { id: 5, title: 'Valid Binary Search Tree', difficulty: 'Medium', topic: 'Tree', time: '35 min' },
        { id: 6, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', topic: 'Tree', time: '45 min' },
        { id: 7, title: 'Implement Trie', difficulty: 'Medium', topic: 'Trie', time: '40 min' },
        { id: 8, title: 'LRU Cache', difficulty: 'Medium', topic: 'Design', time: '35 min' },
        { id: 9, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', topic: 'Tree', time: '20 min' },
        { id: 10, title: 'Reverse Linked List', difficulty: 'Easy', topic: 'Linked List', time: '15 min' },
      ]
    },
    {
      id: 'algorithms',
      icon: Zap,
      title: 'Algorithms',
      description: 'Sorting, Searching, Dynamic Programming, Greedy',
      problems: 200,
      color: 'from-green-500 to-green-600',
      problemList: [
        { id: 11, title: 'Binary Search', difficulty: 'Easy', topic: 'Search', time: '20 min' },
        { id: 12, title: 'Merge Sort', difficulty: 'Medium', topic: 'Sorting', time: '30 min' },
        { id: 13, title: 'Quick Sort', difficulty: 'Medium', topic: 'Sorting', time: '35 min' },
        { id: 14, title: 'Longest Common Subsequence', difficulty: 'Medium', topic: 'Dynamic Programming', time: '40 min' },
        { id: 15, title: 'Coin Change', difficulty: 'Medium', topic: 'Dynamic Programming', time: '35 min' },
        { id: 16, title: 'Edit Distance', difficulty: 'Hard', topic: 'Dynamic Programming', time: '50 min' },
        { id: 17, title: 'Knapsack Problem', difficulty: 'Medium', topic: 'Dynamic Programming', time: '45 min' },
        { id: 18, title: 'Dijkstra Algorithm', difficulty: 'Hard', topic: 'Graph', time: '60 min' },
        { id: 19, title: 'Breadth First Search', difficulty: 'Medium', topic: 'Graph', time: '30 min' },
        { id: 20, title: 'Depth First Search', difficulty: 'Medium', topic: 'Graph', time: '30 min' },
      ]
    },
    {
      id: 'system-design',
      icon: Database,
      title: 'System Design',
      description: 'Scalability, Load Balancing, Databases, Caching',
      problems: 80,
      color: 'from-purple-500 to-purple-600',
      problemList: [
        { id: 21, title: 'Design URL Shortener', difficulty: 'Medium', topic: 'System Design', time: '45 min' },
        { id: 22, title: 'Design Chat System', difficulty: 'Medium', topic: 'System Design', time: '60 min' },
        { id: 23, title: 'Design News Feed', difficulty: 'Hard', topic: 'System Design', time: '60 min' },
        { id: 24, title: 'Design Search Engine', difficulty: 'Hard', topic: 'System Design', time: '90 min' },
        { id: 25, title: 'Design Distributed Cache', difficulty: 'Hard', topic: 'System Design', time: '75 min' },
        { id: 26, title: 'Design Rate Limiter', difficulty: 'Medium', topic: 'System Design', time: '50 min' },
        { id: 27, title: 'Design Load Balancer', difficulty: 'Hard', topic: 'System Design', time: '70 min' },
        { id: 28, title: 'Design Database Sharding', difficulty: 'Hard', topic: 'System Design', time: '80 min' },
        { id: 29, title: 'Design Notification System', difficulty: 'Medium', topic: 'System Design', time: '55 min' },
        { id: 30, title: 'Design Web Crawler', difficulty: 'Hard', topic: 'System Design', time: '85 min' },
      ]
    },
    {
      id: 'problem-solving',
      icon: Brain,
      title: 'Problem Solving',
      description: 'Logic Puzzles, Mathematical Problems, Patterns',
      problems: 120,
      color: 'from-orange-500 to-orange-600',
      problemList: [
        { id: 31, title: 'FizzBuzz', difficulty: 'Easy', topic: 'Logic', time: '10 min' },
        { id: 32, title: 'Palindrome Number', difficulty: 'Easy', topic: 'Math', time: '15 min' },
        { id: 33, title: 'Roman to Integer', difficulty: 'Easy', topic: 'String', time: '20 min' },
        { id: 34, title: 'Valid Sudoku', difficulty: 'Medium', topic: 'Logic', time: '40 min' },
        { id: 35, title: 'N-Queens', difficulty: 'Hard', topic: 'Backtracking', time: '60 min' },
        { id: 36, title: 'Sudoku Solver', difficulty: 'Hard', topic: 'Backtracking', time: '70 min' },
        { id: 37, title: 'Word Ladder', difficulty: 'Hard', topic: 'BFS', time: '50 min' },
        { id: 38, title: 'Generate Parentheses', difficulty: 'Medium', topic: 'Backtracking', time: '35 min' },
        { id: 39, title: 'Combination Sum', difficulty: 'Medium', topic: 'Backtracking', time: '40 min' },
        { id: 40, title: 'Permutations', difficulty: 'Medium', topic: 'Backtracking', time: '30 min' },
      ]
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-orange-100 text-orange-800';
      case 'Hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // If a category is selected, show the problems for that category
  if (selectedCategory) {
    const category = categories.find(cat => cat.id === selectedCategory);
    if (!category) return null;

    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} py-8`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`mb-4 px-4 py-2 rounded-lg ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-white hover:bg-gray-50 text-gray-900'} transition-colors duration-200`}
              >
                ← Back to Interview Prep
              </button>
              
              <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6`}>
                <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                  {category.title}
                </h1>
                <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  {category.description}
                </p>
                <div className="text-blue-600 font-medium">{category.problems} problems available</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.problemList.map((problem, index) => (
                <motion.div
                  key={problem.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`${isDarkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white hover:bg-gray-50'} rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 p-6 cursor-pointer`}
                  // onClick={() => window.location.href = `/problems/${problem.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                    <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {problem.time}
                    </span>
                  </div>
                  
                  <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                    {problem.title}
                  </h3>
                  
                  <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {problem.topic}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Default view: show category selection
  const companies = [
    { name: 'Google', problems: 180, logo: '🇬' },
    { name: 'Meta', problems: 150, logo: '🇫' },
    { name: 'Amazon', problems: 200, logo: '🇦' },
    { name: 'Apple', problems: 120, logo: '🍎' },
    { name: 'Microsoft', problems: 160, logo: '🇲' },
    { name: 'Netflix', problems: 90, logo: '🇳' },
  ];

  const studyPlan = [
    { week: 1, topic: 'Arrays & Strings', completed: true },
    { week: 2, topic: 'Linked Lists', completed: true },
    { week: 3, topic: 'Stacks & Queues', completed: true },
    { week: 4, topic: 'Trees & Graphs', completed: false },
    { week: 5, topic: 'Dynamic Programming', completed: false },
    { week: 6, topic: 'System Design Basics', completed: false },
  ];
  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Interview Preparation</h1>
            <p className={`text-xl ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Ace your technical interviews with our comprehensive preparation platform
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                    <div className={`h-2 bg-gradient-to-r ${category.color}`} />
                    <div className={`p-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mb-4`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>{category.title}</h3>
                      <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} text-sm mb-4`}>{category.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-blue-600">{category.problems} problems</span>
                        <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                          Start →
                        </button>
                      </div>
                    </div>
                </motion.div>
              );
            })}
          </div>

          {/* Study Plan */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}
            >
              <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>6-Week Study Plan</h2>
              <div className="space-y-4">
                {studyPlan.map((item) => (
                  <div key={item.week} className="flex items-center space-x-4">
                    {item.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <div className="h-5 w-5 rounded-full border-2 border-gray-300" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`font-medium ${item.completed ? (isDarkMode ? 'text-white' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`}>
                          Week {item.week}: {item.topic}
                        </span>
                        {item.completed && (
                          <span className="text-sm text-green-600 font-medium">Completed</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className={`w-full mt-6 ${isDarkMode ? 'bg-blue-700 hover:bg-blue-600' : 'bg-blue-600 hover:bg-blue-700'} text-white py-3 rounded-lg transition-colors duration-200`}>
                Continue Study Plan
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6`}
            >
              <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>Company-Specific Practice</h2>
              <div className="grid grid-cols-2 gap-4">
                {companies.map((company) => (
                  <div
                    key={company.name}
                    className={`p-4 border rounded-lg transition-colors duration-200 cursor-pointer ${
                      isDarkMode 
                        ? 'border-gray-700 hover:border-blue-500 hover:bg-blue-900/20' 
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{company.logo}</span>
                      <div>
                        <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{company.name}</h3>
                        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{company.problems} problems</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Featured Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className={`${isDarkMode ? 'bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800' : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600'} rounded-xl p-8 text-white shadow-2xl`}
          >
            <div className="text-center">
              <BookOpen className="h-12 w-12 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Interview Guide</h2>
              <p className={`text-xl ${isDarkMode ? 'text-indigo-200' : 'text-indigo-100'} mb-6`}>
                Complete guide with tips, tricks, and strategies for technical interviews
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className={`bg-white ${isDarkMode ? 'text-indigo-800 hover:bg-indigo-50' : 'text-indigo-600 hover:bg-indigo-50'} px-6 py-3 rounded-lg font-semibold transition-colors duration-200`}>
                  Download Guide
                </button>
                <button className={`border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white ${isDarkMode ? 'hover:text-indigo-800' : 'hover:text-indigo-600'} transition-colors duration-200`}>
                  Mock Interviews
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default InterviewPrep;