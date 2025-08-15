import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Code, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Twitter, 
  Linkedin, 
  Youtube,
  Heart,
  ArrowUp,
  Zap
} from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDarkMode }) => {
  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  const quickLinks = [
    { name: 'Problems', path: '/problems', icon: Zap },
    { name: 'Contests', path: '/contests', icon: Code },
    { name: 'Interview Prep', path: '/interview-prep', icon: Mail },
    { name: 'Leaderboard', path: '/leaderboard', icon: MapPin },
  ];

  const socialLinks = [
    { 
      name: 'GitHub', 
      icon: Github, 
      url: 'https://github.com/Arvind-JamesBond', 
      lightColor: 'text-gray-700 hover:text-gray-900',
      darkColor: 'text-gray-400 hover:text-white',
      bgLight: 'bg-gray-100 hover:bg-gray-200',
      bgDark: 'bg-gray-800 hover:bg-gray-700'
    },
    { 
      name: 'Twitter', 
      icon: Twitter, 
      url: 'https://x.com/home', 
      lightColor: 'text-blue-500 hover:text-blue-700',
      darkColor: 'text-blue-400 hover:text-blue-300',
      bgLight: 'bg-blue-50 hover:bg-blue-100',
      bgDark: 'bg-gray-800 hover:bg-gray-700'
    },
    { 
      name: 'LinkedIn', 
      icon: Linkedin, 
      url: 'https://www.linkedin.com/feed/', 
      lightColor: 'text-blue-600 hover:text-blue-800',
      darkColor: 'text-blue-400 hover:text-blue-300',
      bgLight: 'bg-blue-50 hover:bg-blue-100',
      bgDark: 'bg-gray-800 hover:bg-gray-700'
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <footer className={`${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border-t`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Brand Section */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  transition: { 
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  } 
                }}
              >
                <Code className={`h-10 w-10 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              </motion.div>
              <motion.span 
                className={`text-2xl font-bold bg-gradient-to-r ${isDarkMode ? 'from-blue-400 to-purple-400' : 'from-blue-600 to-purple-600'} bg-clip-text text-transparent`}
                whileHover={{ scale: 1.05 }}
              >
                CodePlatform
              </motion.span>
            </motion.div>
            
            <motion.p 
              className={`text-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}
              whileHover={{ scale: 1.01 }}
            >
              Master your coding skills with our comprehensive platform featuring challenges, 
              contests, and interview preparation.
            </motion.p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={itemVariants}
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 rounded-full transition-all duration-300 ${
                      isDarkMode ? social.bgDark : social.bgLight
                    } ${isDarkMode ? social.darkColor : social.lightColor}`}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <motion.h3 
              className={`text-xl font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}
              whileHover={{ x: 7 }}
            >
              Quick Links
            </motion.h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.li 
                    key={link.name}
                    variants={itemVariants}
                    whileHover={{ x: 5 }}
                  >
                    <Link
                      to={link.path}
                      className={`flex items-center space-x-2 text-md transition-all duration-300 ${
                        isDarkMode 
                          ? 'text-gray-400 hover:text-blue-400' 
                          : 'text-gray-600 hover:text-blue-600'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                      <span>{link.name}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <motion.h3 
              className={`text-xl font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}
              whileHover={{ x: 5 }}
            >
              Contact Us
            </motion.h3>
            <div className="space-y-4">
              <motion.div 
                className={`flex items-center space-x-3 text-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
                whileHover={{ x: 5 }}
              >
                <motion.div whileHover={{ scale: 1.2 }}>
                  <Mail className={`h-5 w-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </motion.div>
                <span>arvindedla9905@gmail.com</span>
              </motion.div>
              <motion.div 
                className={`flex items-center space-x-3 text-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
                whileHover={{ x: 5 }}
              >
                <motion.div whileHover={{ scale: 1.2 }}>
                  <Phone className={`h-5 w-5 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
                </motion.div>
                <span>+91 9905407353</span>
              </motion.div>
              <motion.div 
                className={`flex items-center space-x-3 text-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
                whileHover={{ x: 5 }}
              >
                <motion.div whileHover={{ scale: 1.2 }}>
                  <MapPin className={`h-5 w-5 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`} />
                </motion.div>
                <span>Delhi</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            variants={itemVariants}
            className="space-y-6"
          >
            <motion.h3 
              className={`text-xl font-bold ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}
              whileHover={{ x: 5 }}
            >
              Stay Updated
            </motion.h3>
            <motion.p 
              className={`text-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
              whileHover={{ scale: 1.01 }}
            >
              Get the latest coding challenges and platform updates.
            </motion.p>
            <div className="space-y-3">
              <motion.input
                type="email"
                placeholder="Enter your email"
                whileFocus={{ scale: 1.02 }}
                className={`w-full px-4 py-3 text-md rounded-lg border transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400 focus:border-blue-400 focus:ring-blue-400/30' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500/30'
                } focus:outline-none focus:ring-2`}
              />
              <motion.button
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: isDarkMode 
                    ? "0 5px 15px rgba(96, 165, 250, 0.3)" 
                    : "0 5px 15px rgba(59, 130, 246, 0.4)"
                }}
                whileTap={{ scale: 0.98 }}
                className={`w-full bg-gradient-to-r ${isDarkMode ? 'from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600' : 'from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'} text-white text-md font-semibold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2`}
              >
                <span>Subscribe</span>
                <motion.div
                  animate={{
                    x: [0, 5, 0],
                    transition: { 
                      duration: 2,
                      repeat: Infinity
                    }
                  }}
                >
                  <ArrowUp className="h-5 w-5 rotate-45" />
                </motion.div>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          className={`mt-16 pt-8 border-t ${isDarkMode ? 'border-gray-800' : 'border-gray-200'} flex flex-col md:flex-row justify-between items-center space-y-5 md:space-y-0`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className={`flex items-center space-x-2 text-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
            whileHover={{ scale: 1.05 }}
          >
            <span>Made with</span>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                transition: { 
                  duration: 1.5,
                  repeat: Infinity
                }
              }}
            >
              <Heart className={`h-5 w-5 ${isDarkMode ? 'text-red-400' : 'text-red-500'} fill-current`} />
            </motion.div>
            <span>by CodePlatform Team</span>
          </motion.div>
          
          <motion.div 
            className={`text-md ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
            whileHover={{ scale: 1.05 }}
          >
            © {new Date().getFullYear()} CodePlatform. All rights reserved.
          </motion.div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ 
              scale: 1.1,
              y: -5,
              boxShadow: isDarkMode 
                ? "0 5px 15px rgba(255, 255, 255, 0.1)" 
                : "0 5px 15px rgba(0, 0, 0, 0.1)"
            }}
            whileTap={{ scale: 0.95 }}
            className={`p-3 rounded-full transition-all duration-300 ${
              isDarkMode 
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
            }`}
          >
            <motion.div
              animate={{
                y: [0, -3, 0],
                transition: { 
                  duration: 2,
                  repeat: Infinity
                }
              }}
            >
              <ArrowUp className="h-6 w-6" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;