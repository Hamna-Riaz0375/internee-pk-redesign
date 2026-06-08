import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState('home');

  const navLinks = [
    { name: 'Home', id: 'home', icon: '🏠' },
    { name: 'Internships', id: 'internships', icon: '💼' },
    { name: 'Courses', id: 'courses', icon: '📚' },
    { name: 'Success', id: 'success', icon: '🏆' },
    { name: 'Contact', id: 'contact', icon: '📞' }
  ];

  const scrollToSection = (sectionId) => {
    setActivePage(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
          onClick={() => scrollToSection('home')}
          style={{ cursor: 'pointer' }}
        >
          <h1>
            <span className="gradient-text">internee</span>
            <span>.pk</span>
            <span style={{ fontSize: '1.5rem' }}>🇵🇰</span>
          </h1>
        </motion.div>

        {/* Desktop Menu */}
        <div className="nav-links desktop">
          {navLinks.map((link) => (
            <motion.a
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={activePage === link.id ? 'active' : ''}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{ cursor: 'pointer' }}
            >
              <span style={{ marginRight: '5px' }}>{link.icon}</span>
              {link.name}
            </motion.a>
          ))}
          <motion.button 
            className="nav-cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('contact')}
          >
            Apply Now 🎯
          </motion.button>
        </div>

        {/* Mobile Hamburger */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <motion.span animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }} />
          <motion.span animate={{ opacity: isOpen ? 0 : 1 }} />
          <motion.span animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }} />
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 20 }}
            >
              {navLinks.map((link) => (
                <motion.a
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  whileHover={{ x: 10 }}
                  style={{ cursor: 'pointer' }}
                >
                  <span style={{ marginRight: '10px' }}>{link.icon}</span>
                  {link.name}
                </motion.a>
              ))}
              <motion.button 
                className="mobile-cta"
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
              >
                Apply Now 🎯
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;