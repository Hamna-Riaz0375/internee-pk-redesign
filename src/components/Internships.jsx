import React from 'react';
import { motion } from 'framer-motion';

const Internships = () => {
  const internships = [
    {
      id: 1,
      title: 'MERN Stack Developer',
      company: 'Tech Solutions Inc.',
      location: 'Lahore 🇵🇰',
      duration: '3 months',
      stipend: '₨ 25,000 - 35,000',
      type: 'Full-time',
      deadline: '15 June 2026',
      icon: '💻',
      skills: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
      openings: 5,
      experience: 'Beginner to Intermediate'
    },
    {
      id: 2,
      title: 'AI/ML Engineer',
      company: 'DataVision AI',
      location: 'Karachi 🇵🇰',
      duration: '4 months',
      stipend: '₨ 30,000 - 45,000',
      type: 'Remote',
      deadline: '20 June 2026',
      icon: '🧠',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Pandas'],
      openings: 3,
      experience: 'Intermediate'
    },
    {
      id: 3,
      title: 'Flutter Developer',
      company: 'AppCraft Studio',
      location: 'Islamabad 🇵🇰',
      duration: '3 months',
      stipend: '₨ 20,000 - 30,000',
      type: 'Hybrid',
      deadline: '10 June 2026',
      icon: '📱',
      skills: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
      openings: 4,
      experience: 'Beginner'
    },
    {
      id: 4,
      title: 'Cloud Engineer',
      company: 'CloudPeak Systems',
      location: 'Rawalpindi 🇵🇰',
      duration: '3 months',
      stipend: '₨ 35,000 - 50,000',
      type: 'Full-time',
      deadline: '25 June 2026',
      icon: '☁️',
      skills: ['AWS', 'Docker', 'Kubernetes', 'Linux'],
      openings: 2,
      experience: 'Intermediate to Advanced'
    },
    {
      id: 5,
      title: 'UI/UX Designer',
      company: 'CreativeDesk',
      location: 'Remote 🇵🇰',
      duration: '2 months',
      stipend: '₨ 15,000 - 25,000',
      type: 'Part-time',
      deadline: '18 June 2026',
      icon: '🎨',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'Wireframing'],
      openings: 6,
      experience: 'Beginner'
    },
    {
      id: 6,
      title: 'Cybersecurity Analyst',
      company: 'SecureNet',
      location: 'Multan 🇵🇰',
      duration: '3 months',
      stipend: '₨ 28,000 - 40,000',
      type: 'Full-time',
      deadline: '22 June 2026',
      icon: '🔒',
      skills: ['Networking', 'Kali Linux', 'Python', 'Security+'],
      openings: 3,
      experience: 'Intermediate'
    }
  ];

  return (
    <section className="internships-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="page-title">
            <span className="gradient-text">💼 Featured Internships</span>
          </h1>
          <p className="page-subtitle">
            Launch your career with Pakistan's top companies 🚀
          </p>
        </motion.div>

        <div className="internships-grid">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.id}
              className="internship-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="card-header">
                <div className="card-icon">{internship.icon}</div>
                <div className="card-badge">{internship.type}</div>
              </div>
              
              <h3>{internship.title}</h3>
              
              <div className="company-info">
                <span>🏢 {internship.company}</span>
                <span>📍 {internship.location}</span>
              </div>
              
              <div className="internship-details">
                <div className="detail">
                  <span className="detail-icon">⏰</span>
                  <span>{internship.duration}</span>
                </div>
                <div className="detail">
                  <span className="detail-icon">💰</span>
                  <span>{internship.stipend}</span>
                </div>
                <div className="detail">
                  <span className="detail-icon">🎯</span>
                  <span>{internship.openings} openings</span>
                </div>
                <div className="detail">
                  <span className="detail-icon">📅</span>
                  <span>Deadline: {internship.deadline}</span>
                </div>
              </div>
              
              <div className="skills-required">
                {internship.skills.map((skill, i) => (
                  <span key={i} className="skill-badge">{skill}</span>
                ))}
              </div>
              
              <div className="experience-level">
                <span className="level-icon">📊</span>
                <span>{internship.experience}</span>
              </div>
              
              <motion.button
                className="apply-now-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert(`✅ Applied for ${internship.title} position! We'll contact you soon.`)}
              >
                Apply Now ✨
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Internships;