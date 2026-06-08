import React from 'react';
import { motion } from 'framer-motion';

const Success = () => {
  const stories = [
    {
      id: 1,
      name: 'Ayesha Khan',
      role: 'Software Engineer at Devsinc',
      company: 'Devsinc',
      story: 'After completing my internship at internee.pk, I got hired within 2 weeks! The mentors were amazing and the projects were real-world based.',
      achievement: 'Placed at 50k/month',
      image: '👩‍💻',
      before: 'Fresh Graduate',
      after: 'Software Engineer'
    },
    {
      id: 2,
      name: 'Hamza Ali',
      role: 'AI Engineer at Systems Ltd',
      company: 'Systems Ltd',
      story: 'The AI/ML internship changed my life. I learned practical skills that helped me land my dream job at a top tech company.',
      achievement: 'Salary doubled',
      image: '👨‍💻',
      before: 'Junior Developer',
      after: 'AI Engineer'
    },
    {
      id: 3,
      name: 'Fatima Zafar',
      role: 'Full Stack Developer',
      company: 'Tech Solutions',
      story: 'internee.pk provided me with the perfect platform to learn and grow. The projects were challenging and industry-relevant.',
      achievement: 'Hired in 1 month',
      image: '🧑‍💻',
      before: 'Intern',
      after: 'Full Stack Developer'
    },
    {
      id: 4,
      name: 'Bilal Ahmed',
      role: 'Cloud Architect',
      company: 'CloudPeak',
      story: 'The cloud computing course and internship gave me hands-on experience with AWS. Now I\'m leading cloud projects!',
      achievement: 'Promoted to Lead',
      image: '👨‍💼',
      before: 'System Admin',
      after: 'Cloud Architect'
    }
  ];

  const stats = [
    { number: '1000+', label: 'Students Placed', icon: '🎓' },
    { number: '50+', label: 'Partner Companies', icon: '🏢' },
    { number: '98%', label: 'Success Rate', icon: '📈' },
    { number: '200+', label: 'Live Projects', icon: '🚀' }
  ];

  return (
    <section className="success-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="page-title">
            <span className="gradient-text">🏆 Success Stories</span>
          </h1>
          <p className="page-subtitle">
            Real people, real transformations ✨
          </p>
        </motion.div>

        {/* Success Stats */}
        <div className="success-stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="success-stat-card"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, type: 'spring' }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <h2>{stat.number}</h2>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Success Stories */}
        <div className="stories-grid">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              className="story-card"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <div className="story-header">
                <div className="story-image">{story.image}</div>
                <div className="story-info">
                  <h3>{story.name}</h3>
                  <p className="story-role">{story.role}</p>
                  <p className="story-company">🏢 {story.company}</p>
                </div>
              </div>
              
              <div className="story-transformation">
                <div className="before-after">
                  <span>📉 Before: {story.before}</span>
                  <span className="arrow">→</span>
                  <span>📈 After: {story.after}</span>
                </div>
              </div>
              
              <p className="story-text">"{story.story}"</p>
              
              <div className="story-achievement">
                <span className="achievement-badge">🏅 {story.achievement}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="success-cta"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2>Ready to Write Your Success Story?</h2>
          <p>Join thousands of successful interns who started their journey with us</p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your Journey 🚀
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Success;