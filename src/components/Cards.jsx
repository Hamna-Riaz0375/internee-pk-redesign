import React from 'react';
import { motion } from 'framer-motion';

const Cards = () => {
  const internships = [
    { 
      title: 'MERN Stack Developer', 
      duration: '3 months', 
      stipend: '15k-25k', 
      openings: 8,
      icon: '💻',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      skills: ['React', 'Node.js', 'MongoDB']
    },
    { 
      title: 'AI/ML Engineer', 
      duration: '4 months', 
      stipend: '20k-30k', 
      openings: 5,
      icon: '🤖',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      skills: ['Python', 'TensorFlow', 'Data Science']
    },
    { 
      title: 'Flutter Developer', 
      duration: '3 months', 
      stipend: '12k-20k', 
      openings: 6,
      icon: '📱',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      skills: ['Flutter', 'Dart', 'Firebase']
    },
    { 
      title: 'Cloud Architect', 
      duration: '3 months', 
      stipend: '18k-28k', 
      openings: 4,
      icon: '☁️',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      skills: ['AWS', 'Docker', 'Kubernetes']
    },
  ];

  return (
    <section className="cards-section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">
          <span className="gradient-text">🔥 Hot Internships</span>
        </h2>
        <p className="section-subtitle">Limited slots! Apply before they're gone</p>
      </motion.div>

      <div className="cards-container">
        {internships.map((internship, index) => (
          <motion.div
            key={index}
            className="card-3d"
            initial={{ opacity: 0, y: 50, rotateX: -15 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ 
              y: -20,
              rotateX: 5,
              boxShadow: "0 30px 40px rgba(0,0,0,0.3)"
            }}
            style={{ background: internship.gradient }}
          >
            <div className="card-icon">{internship.icon}</div>
            <h3>{internship.title}</h3>
            <div className="card-info">
              <span>⏰ {internship.duration}</span>
              <span>💰 {internship.stipend}</span>
              <span>🎯 {internship.openings} slots left</span>
            </div>
            <div className="skills">
              {internship.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
            <motion.button
              className="apply-btn-gradient"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              Apply Now →
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Cards;