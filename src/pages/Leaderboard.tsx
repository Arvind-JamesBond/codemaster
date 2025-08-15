import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, TrendingUp, Filter } from 'lucide-react';

interface LeaderboardProps {
  isDarkMode: boolean;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ isDarkMode }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('all-time');

  const leaderboardData = [
    {
      rank: 1,
      username: 'Arvind',
      problems: 2847,
      rating: 3421,
      // country: '🇺🇸',
      streak: 127,
      change: '+12',
    },
    {
      rank: 2,
      username: 'Rohit',
      problems: 2634,
      rating: 3298,
      streak: 94,
      change: '+5',
    },
    {
      rank: 3,
      username: 'Ritik',
      problems: 2521,
      rating: 3187,
      
      streak: 82,
      change: '-3',
    },
    {
      rank: 4,
      username: 'Piyush',
      problems: 2398,
      rating: 3045,
      
      streak: 156,
      change: '+8',
    },
    {
      rank: 5,
      username: 'Pirya',
      problems: 2287,
      rating: 2956,
      
      streak: 67,
      change: '+2',
    },
    {
      rank: 6,
      username: 'Jaanu',
      problems: 2156,
      rating: 2834,
      
      streak: 45,
      change: '-1',
    },
    {
      rank: 7,
      username: 'Charu',
      problems: 2043,
      rating: 2721,
    
      streak: 38,
      change: '+15',
    },
    {
      rank: 8,
      username: 'Archana',
      problems: 1934,
      rating: 2687,
      
      streak: 29,
      change: '+4',
    },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <span className="font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getChangeColor = (change: string) => {
    if (change.startsWith('+')) return 'text-green-600';
    if (change.startsWith('-')) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Global Leaderboard</h1>
            <p className={`text-xl ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              See how you rank against the world's best coders
            </p>
          </div>

          {/* Period Filter */}
          <div className="flex justify-center mb-8">
            <div className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-lg shadow-sm border p-1 flex`}>
              {['weekly', 'monthly', 'yearly', 'all-time'].map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    selectedPeriod === period
                      ? `${isDarkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'}`
                      : `${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`
                  }`}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
{/* Top 3 Podium */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 relative">
  {/* Podium Base */}
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-yellow-400 via-purple-500 to-amber-600 rounded-full opacity-20"
  />
  
  {leaderboardData.slice(0, 3).map((user, index) => (
    <motion.div
      key={user.username}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        type: "spring",
        damping: 15,
        stiffness: 100,
        delay: index * 0.15
      }}
      whileHover={{
        y: -10,
        transition: { duration: 0.3 }
      }}
      className={`relative ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      } rounded-2xl shadow-xl hover:shadow-2xl p-6 text-center transition-all duration-300 ${
        index === 0 ? 'ring-2 ring-yellow-400 md:order-2' : 
        index === 1 ? 'md:order-1' : 'md:order-3'
      }`}
    >
      {/* Floating effect */}
      <motion.div
        whileHover={{ 
          y: [0, -5, 0],
          transition: { 
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          } 
        }}
        className="mb-4"
      >
        {getRankIcon(user.rank)}
      </motion.div>
      
      {/* User info with staggered animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 + index * 0.1 }}
      >
        <div className="flex items-center justify-center space-x-2 mb-2">
          <motion.span 
            whileHover={{ scale: 1.2 }}
            className="text-2xl"
          >
            {user.country}
          </motion.span>
          <motion.h3 
            whileHover={{ color: "#3b82f6" }}
            className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
          >
            {user.username}
          </motion.h3>
        </div>
        
        {/* Stats with staggered entry */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 + index * 0.1 }}
          className={`space-y-3 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
        >
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex justify-between bg-gradient-to-r from-transparent via-gray-100/50 to-transparent dark:via-gray-700/30 p-2 rounded"
          >
            <span>Problems Solved:</span>
            <span className="font-semibold">{user.problems.toLocaleString()}</span>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex justify-between bg-gradient-to-r from-transparent via-gray-100/50 to-transparent dark:via-gray-700/30 p-2 rounded"
          >
            <span>Rating:</span>
            <span className="font-semibold text-blue-600">{user.rating}</span>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex justify-between bg-gradient-to-r from-transparent via-gray-100/50 to-transparent dark:via-gray-700/30 p-2 rounded"
          >
            <span>Streak:</span>
            <span className="font-semibold text-orange-600">{user.streak} days</span>
          </motion.div>
        </motion.div>
        
        {/* Change indicator with pulse animation */}
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          className={`mt-4 flex items-center justify-center space-x-1 ${getChangeColor(user.change)}`}
        >
          <motion.div
            animate={{
              y: [0, -3, 0],
              transition: { 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <TrendingUp className="h-4 w-4" />
          </motion.div>
          <span className="font-medium">{user.change}</span>
        </motion.div>
      </motion.div>
      
      {/* Glow effect for top spot */}
      {index === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 0.5 }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400 to-transparent pointer-events-none"
        />
      )}
    </motion.div>
  ))}
</div>
          {/* Full Leaderboard Table */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden`}
          >
            <div className={`px-6 py-4 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} flex items-center justify-between`}>
              <h2 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Complete Rankings</h2>
              <Filter className={`h-5 w-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}>
                  <tr>
                    <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                      Rank
                    </th>
                    <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                      User
                    </th>
                    <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                      Problems
                    </th>
                    <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                      Rating
                    </th>
                    <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                      Streak
                    </th>
                    <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                      Change
                    </th>
                  </tr>
                </thead>
                <tbody className={`${isDarkMode ? 'bg-gray-800 divide-gray-700' : 'bg-white divide-gray-200'} divide-y`}>
                  {leaderboardData.map((user, index) => (
                    <motion.tr
                      key={user.username}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className={`transition-colors duration-200 ${
                        isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                      } ${
                        index < 3 ? (isDarkMode ? 'bg-gradient-to-r from-yellow-900/20 to-transparent' : 'bg-gradient-to-r from-yellow-50 to-transparent') : ''
                      }`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getRankIcon(user.rank)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{user.country}</span>
                          <span className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{user.username}</span>
                        </div>
                      </td>
                      <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {user.problems.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                        {user.rating}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600">
                        {user.streak} days
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${getChangeColor(user.change)}`}>
                          {user.change}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;