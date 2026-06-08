import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            ⚡ 1000+ Interns Hired
          </motion.div>
          
          <h1>
            Launch Your Career with{' '}
            <span className="gradient-text">
              <TypeAnimation
                sequence={[
                  'Real Projects',
                  2000,
                  'Expert Mentors',
                  2000,
                  'Top Companies',
                  2000,
                  'Industry Experience',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h1>
          
          <p className="hero-description">
            Join Pakistan's fastest growing internship platform. Get hands-on experience 
            with real-world projects and land your dream job!
          </p>

          <div className="hero-buttons">
            <motion.button 
              className="btn-primary"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,107,107,0.6)" }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                boxShadow: ["0 0 0px rgba(255,107,107,0)", "0 0 20px rgba(255,107,107,0.5)", "0 0 0px rgba(255,107,107,0)"],
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Start Internship →
            </motion.button>
            <motion.button 
              className="btn-secondary"
              whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.95 }}
            >
              Watch Demo ▶
            </motion.button>
          </div>

          <div className="trust-badge">
            <p>Trusted by 50+ companies</p>
            <div className="company-logos">
              {['🏢', '💻', '🚀', '📱', '☁️'].map((logo, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                >
                  {logo}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-stats"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="stat-card">
          <motion.h3
            animate={{ count: 500 }}
            transition={{ duration: 2 }}
          >
            500+
          </motion.h3>
          <p>Active Interns</p>
        </div>
        <div className="stat-card">
          <motion.h3>50+</motion.h3>
          <p>Partner Companies</p>
        </div>
        <div className="stat-card">
          <motion.h3>98%</motion.h3>
          <p>Satisfaction Rate</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;