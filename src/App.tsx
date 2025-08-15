import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Problems from './pages/Problems';
import ProblemDetail from './pages/ProblemDetail';
import Contests from './pages/Contests';
import InterviewPrep from './pages/InterviewPrep';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import { useLocation } from 'react-router-dom';

function AppContent() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Navigation isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <motion.main 
        className="pt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Routes>
          <Route path="/" element={<Home isDarkMode={isDarkMode} />} />
          <Route path="/problems" element={<Problems isDarkMode={isDarkMode} />} />
          <Route path="/problems/:id" element={<ProblemDetail isDarkMode={isDarkMode} />} />
          <Route path="/contests" element={<Contests isDarkMode={isDarkMode} />} />
          <Route path="/interview-prep" element={<InterviewPrep isDarkMode={isDarkMode} />} />
          <Route path="/leaderboard" element={<Leaderboard isDarkMode={isDarkMode} />} />
          <Route path="/profile" element={<Profile isDarkMode={isDarkMode} />} />
        </Routes>
      </motion.main>
      {location.pathname === '/' && <Footer isDarkMode={isDarkMode} />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;