import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Trophy, ArrowRight } from 'lucide-react';

interface ContestsProps {
  isDarkMode: boolean;
}

const Contests: React.FC<ContestsProps> = ({ isDarkMode }) => {
  const contests = [
    {
      id: 1,
      title: 'Weekly Contest 370',
      status: 'upcoming',
      startTime: '2024-12-15T10:30:00',
      duration: '1h 30m',
      participants: 12543,
      prize: '$500',
    },
    {
      id: 2,
      title: 'Biweekly Contest 118',
      status: 'live',
      startTime: '2024-12-14T14:30:00',
      duration: '1h 30m',
      participants: 8932,
      prize: '$300',
    },
    {
      id: 3,
      title: 'Weekly Contest 369',
      status: 'finished',
      startTime: '2024-12-08T10:30:00',
      duration: '1h 30m',
      participants: 15678,
      prize: '$500',
    },
    {
      id: 4,
      title: 'Biweekly Contest 117',
      status: 'finished',
      startTime: '2024-12-01T14:30:00',
      duration: '1h 30m',
      participants: 11234,
      prize: '$300',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'live':
        return 'bg-red-100 text-red-800 animate-pulse';
      case 'finished':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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
            <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Coding Contests</h1>
            <p className={`text-xl ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Test your skills in competitive programming challenges
            </p>
          </div>

          {/* Featured Contest */}
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-xl p-8 mb-12 text-white shadow-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">🏆 Championship Series</h2>
                  <p className="text-lg mb-4">Grand prize of $10,000 for the top performer!</p>
                  <div className="flex items-center space-x-6 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Dec 20, 2024</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>3 hours</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>50,000+ registered</span>
                    </div>
                  </div>
                </div>
                <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                  Register Now
                </button>
              </div>
            </motion.div>
          </div>

          {/* Contest Grid */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
  {contests.map((contest, index) => (
    <motion.div
      key={contest.id}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ 
        y: -5,
        scale: 1.02,
        boxShadow: isDarkMode 
          ? "0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.1)"
          : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
      className={`relative ${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-lg overflow-hidden group`}
    >
      {/* Background gradient overlay on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 
        ${isDarkMode ? 'from-blue-900/10 via-purple-900/10 to-transparent' : 'from-blue-50 via-purple-50 to-transparent'}`}></div>
      
      {/* Animated border on hover */}
      <div className={`absolute inset-0 rounded-2xl p-[2px] pointer-events-none 
        ${isDarkMode ? 'group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-purple-600' : 'group-hover:bg-gradient-to-br group-hover:from-blue-400 group-hover:to-purple-400'}
        opacity-0 group-hover:opacity-100 transition-all duration-700`}></div>
      
      <div className="relative p-6 z-10">
        <div className="flex items-center justify-between mb-4">
          <motion.h3 
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400 }}
            className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
          >
            {contest.title}
          </motion.h3>
          <motion.span 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: index * 0.1 + 0.3 }}
            className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(contest.status)}`}
          >
            {contest.status.charAt(0).toUpperCase() + contest.status.slice(1)}
          </motion.span>
        </div>

        <div className="space-y-3 mb-6">
          {[
            { icon: Calendar, text: formatDate(contest.startTime) },
            { icon: Clock, text: `Duration: ${contest.duration}` },
            { icon: Users, text: `${contest.participants.toLocaleString()} participants` },
            { icon: Trophy, text: `Prize: ${contest.prize}` }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.2 + i * 0.05 }}
              className={`flex items-center space-x-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              <span>{item.text}</span>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-between items-center">
          {contest.status === 'upcoming' && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative overflow-hidden ${isDarkMode ? 'bg-blue-700 hover:bg-blue-600' : 'bg-blue-600 hover:bg-blue-700'} text-white px-6 py-2 rounded-lg transition-all duration-300`}
            >
              <span className="relative z-10">Register</span>
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </motion.button>
          )}
          {contest.status === 'live' && (
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                boxShadow: isDarkMode 
                  ? ["0 0 0 0 rgba(239, 68, 68, 0.7)", "0 0 0 10px rgba(239, 68, 68, 0)"]
                  : ["0 0 0 0 rgba(220, 38, 38, 0.7)", "0 0 0 10px rgba(220, 38, 38, 0)"],
              }}
              transition={{
                boxShadow: {
                  repeat: Infinity,
                  duration: 2,
                  repeatType: "reverse"
                }
              }}
              className={`relative overflow-hidden ${isDarkMode ? 'bg-red-700 hover:bg-red-600' : 'bg-red-600 hover:bg-red-700'} text-white px-6 py-2 rounded-lg transition-all duration-300`}
            >
              <span className="relative z-10">Join Now</span>
              <span className="absolute inset-0 bg-gradient-to-r from-red-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </motion.button>
          )}
          {contest.status === 'finished' && (
            <motion.button 
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className={`relative overflow-hidden ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-600 hover:bg-gray-700'} text-white px-6 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2`}
            >
              <span className="relative z-10">View Results</span>
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <ArrowRight className="h-4 w-4" />
              </motion.span>
              <span className="absolute inset-0 bg-gradient-to-r from-gray-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  ))}
</div>

          {/* Contest Schedule */}
          <div className="mt-16">
            <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-8 text-center`}>Contest Schedule</h2>
            <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow overflow-hidden`}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}>
                    <tr>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                        Contest
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                        Date & Time
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                        Duration
                      </th>
                      <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className={`${isDarkMode ? 'bg-gray-800 divide-gray-700' : 'bg-white divide-gray-200'} divide-y`}>
                    {contests.map((contest) => (
                      <tr key={contest.id} className={`transition-colors duration-200 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-yellow-50'}`}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{contest.title}</div>
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {formatDate(contest.startTime)}
                        </td>
                        <td className={`px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          {contest.duration}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(contest.status)}`}>
                            {contest.status.charAt(0).toUpperCase() + contest.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contests;