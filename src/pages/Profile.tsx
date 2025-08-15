import React from 'react';
import { motion } from 'framer-motion';
import { User, Calendar, Trophy, Target, TrendingUp, Code, Clock, Star, Mail, Lock, Eye, EyeOff } from 'lucide-react';

interface ProfileProps {
  isDarkMode: boolean;
}

const Profile: React.FC<ProfileProps> = ({ isDarkMode }) => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [isSignUp, setIsSignUp] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [formData, setFormData] = React.useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} py-8 flex items-center justify-center`}>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            type: 'spring',
            stiffness: 100,
            damping: 15,
            duration: 0.5
          }}
          className={`max-w-md w-full mx-4 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8`}
        >
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <motion.div 
              className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <User className="h-8 w-8 text-white" />
            </motion.div>
            <motion.h1 
              className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </motion.h1>
            <motion.p 
              className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
              initial={{ y: -10 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.25 }}
            >
              {isSignUp ? 'Join our coding community' : 'Sign in to your account'}
            </motion.p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isSignUp && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Username
                </label>
                <motion.input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-lg border transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 hover:border-blue-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 hover:border-blue-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  placeholder="Enter your username"
                  required
                  whileFocus={{ scale: 1.01 }}
                />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: isSignUp ? 0.35 : 0.3 }}
            >
              <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                Email
              </label>
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.005 }}
              >
                <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 hover:border-blue-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 hover:border-blue-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  placeholder="Enter your email"
                  required
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: isSignUp ? 0.4 : 0.35 }}
            >
              <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                Password
              </label>
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.005 }}
              >
                <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-12 py-3 rounded-lg border transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 hover:border-blue-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 hover:border-blue-400'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                  placeholder="Enter your password"
                  required
                />
                <motion.button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </motion.button>
              </motion.div>
            </motion.div>

            {isSignUp && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 }}
              >
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Confirm Password
                </label>
                <motion.div 
                  className="relative"
                  whileHover={{ scale: 1.005 }}
                >
                  <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-300 ${
                      isDarkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500 hover:border-blue-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 hover:border-blue-400'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/20`}
                    placeholder="Confirm your password"
                    required
                  />
                </motion.div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: isSignUp ? 0.5 : 0.4 }}
            >
              <motion.button
                type="submit"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                }}
                whileTap={{ 
                  scale: 0.98,
                  boxShadow: '0 5px 10px rgba(0,0,0,0.1)'
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300"
              >
                {isSignUp ? 'Create Account' : 'Sign In'}
              </motion.button>
            </motion.div>
          </form>

          <motion.div 
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: isSignUp ? 0.55 : 0.45 }}
          >
            <motion.button
              onClick={() => setIsSignUp(!isSignUp)}
              className={`text-sm ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'} transition-colors duration-300`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  const userStats = {
    username: 'CodeMaster',
    joinDate: 'January 2023',
    problemsSolved: 40,
    totalProblems: 1200,
    rating: 1856,
    rank: 2456,
    streak: 23,
    maxStreak: 45,
  };

  const difficultyStats = [
    { level: 'Easy', solved: 120, total: 400, color: 'bg-green-500' },
    { level: 'Medium', solved: 98, total: 600, color: 'bg-orange-500' },
    { level: 'Hard', solved: 29, total: 200, color: 'bg-red-500' },
  ];

  const recentActivity = [
    { problem: 'Two Sum', difficulty: 'Easy', status: 'Solved', date: '2 hours ago' },
    { problem: 'Binary Tree Inorder Traversal', difficulty: 'Medium', status: 'Solved', date: '1 day ago' },
    { problem: 'Valid Parentheses', difficulty: 'Easy', status: 'Attempted', date: '2 days ago' },
    { problem: 'Merge Two Sorted Lists', difficulty: 'Easy', status: 'Solved', date: '3 days ago' },
  ];

  const achievements = [
    { title: 'First Blood', description: 'Solve your first problem', earned: true },
    { title: 'Speed Demon', description: 'Solve 3 problems in 1 hour', earned: true },
    { title: 'Consistency King', description: 'Maintain 30-day streak', earned: false },
    { title: 'Hard Problem Solver', description: 'Solve 50 hard problems', earned: false },
  ];

  const languages = [
    { name: 'JavaScript', problems: 156 },
    { name: 'Python', problems: 91 },
    { name: 'Java', problems: 0 },
    { name: 'C++', problems: 0 },
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Header */}
          <motion.div
            className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-8 mb-8`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <motion.div 
                className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <User className="h-12 w-12 text-white" />
              </motion.div>
              <div className="flex-1">
                <motion.h1 
                  className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                  whileHover={{ x: 5 }}
                >
                  {userStats.username}
                </motion.h1>
                <div className={`flex items-center space-x-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mt-2`}>
                  <motion.div 
                    className="flex items-center space-x-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Joined {userStats.joinDate}</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Trophy className="h-4 w-4" />
                    <span>Rank #{userStats.rank.toLocaleString()}</span>
                  </motion.div>
                </div>
              </div>
              <motion.div 
                className="text-right"
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-2xl font-bold text-blue-600">{userStats.rating}</div>
                <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Current Rating</div>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Problem Statistics */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
                className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6`}
                whileHover={{ 
                  y: -5,
                  boxShadow: isDarkMode ? '0 10px 25px rgba(0,0,0,0.3)' : '0 10px 25px rgba(0,0,0,0.1)'
                }}
              >
                <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>Problem Statistics</h2>
                <div className="space-y-4">
                  {difficultyStats.map((stat) => (
                    <motion.div 
                      key={stat.level} 
                      className="space-y-2"
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex justify-between items-center">
                        <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{stat.level}</span>
                        <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {stat.solved} / {stat.total}
                        </span>
                      </div>
                      <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
                        <motion.div
                          className={`${stat.color} h-2 rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${(stat.solved / stat.total) * 100}%` }}
                          transition={{ duration: 1, delay: 0.5, type: 'spring' }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
                <motion.div 
                  className={`mt-6 p-4 ${isDarkMode ? 'bg-blue-900/20' : 'bg-blue-50'} rounded-lg`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{userStats.problemsSolved}</div>
                      <div className="text-sm text-blue-600">Problems Solved</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-700">
                        {Math.round((userStats.problemsSolved / userStats.totalProblems) * 100)}%
                      </div>
                      <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Progress</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
                className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6`}
                whileHover={{ 
                  y: -5,
                  boxShadow: isDarkMode ? '0 10px 25px rgba(0,0,0,0.3)' : '0 10px 25px rgba(0,0,0,0.1)'
                }}
              >
                <h2 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>Recent Activity</h2>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <motion.div 
                      key={index} 
                      className={`flex items-center justify-between py-3 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-100'} last:border-b-0`}
                      whileHover={{ 
                        scale: 1.01,
                        backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(249, 250, 251, 0.8)'
                      }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className="flex items-center space-x-3">
                        <motion.div 
                          className={`w-3 h-3 rounded-full ${
                            activity.status === 'Solved' ? 'bg-green-500' : 'bg-yellow-500'
                          }`}
                          animate={{ 
                            scale: [1, 1.2, 1],
                            opacity: [1, 0.8, 1]
                          }}
                          transition={{ 
                            repeat: Infinity,
                            duration: 2,
                            delay: index * 0.2
                          }}
                        />
                        <div>
                          <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{activity.problem}</div>
                          <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{activity.difficulty}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm font-medium ${
                          activity.status === 'Solved' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {activity.status}
                        </div>
                        <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{activity.date}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Stats Cards */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                <motion.div 
                  className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-4 text-center`}
                  whileHover={{ 
                    y: -5,
                    scale: 1.03,
                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                  }}
                >
                  <Target className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{userStats.streak}</div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Current Streak</div>
                </motion.div>
                <motion.div 
                  className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow p-4 text-center`}
                  whileHover={{ 
                    y: -5,
                    scale: 1.03,
                    boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                  }}
                >
                  <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <div className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{userStats.maxStreak}</div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Max Streak</div>
                </motion.div>
              </motion.div>

              {/* Programming Languages */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
                className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6`}
                whileHover={{ 
                  y: -5,
                  boxShadow: isDarkMode ? '0 10px 25px rgba(0,0,0,0.3)' : '0 10px 25px rgba(0,0,0,0.1)'
                }}
              >
                <h2 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4 flex items-center`}>
                  <Code className="h-5 w-5 mr-2" />
                  Languages Used
                </h2>
                <div className="space-y-3">
                  {languages.map((lang) => (
                    <motion.div 
                      key={lang.name} 
                      className="flex items-center justify-between py-2 px-2 rounded-lg"
                      whileHover={{ 
                        scale: 1.02,
                        backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(249, 250, 251, 0.8)'
                      }}
                    >
                      <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{lang.name}</span>
                      <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{lang.problems} problems</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 100, delay: 0.4 }}
                className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6`}
                whileHover={{ 
                  y: -5,
                  boxShadow: isDarkMode ? '0 10px 25px rgba(0,0,0,0.3)' : '0 10px 25px rgba(0,0,0,0.1)'
                }}
              >
                <h2 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4 flex items-center`}>
                  <Star className="h-5 w-5 mr-2" />
                  Achievements
                </h2>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <motion.div 
                      key={index} 
                      className={`flex items-start space-x-3 p-3 rounded-lg ${
                        achievement.earned 
                          ? `${isDarkMode ? 'bg-yellow-900/20 border border-yellow-700' : 'bg-yellow-50 border border-yellow-200'}` 
                          : `${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <motion.div 
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          achievement.earned ? 'bg-yellow-500' : 'bg-gray-300'
                        }`}
                        whileHover={{ rotate: 15 }}
                      >
                        {achievement.earned && <Trophy className="h-3 w-3 text-white" />}
                      </motion.div>
                      <div className="flex-1">
                        <div className={`font-medium ${achievement.earned ? (isDarkMode ? 'text-yellow-300' : 'text-yellow-800') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`}>
                          {achievement.title}
                        </div>
                        <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{achievement.description}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;