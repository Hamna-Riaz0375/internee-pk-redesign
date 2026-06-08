import React from 'react';
import { motion, useInView } from 'framer-motion';

const Stats = () => {
  const ref = React.useRef();
  const isInView = useInView(ref, { once: true });

  const stats = [
    { number: 1000, label: 'Students Placed', icon: '🎓' },
    { number: 50, label: 'Expert Trainers', icon: '👨‍🏫' },
    { number: 200, label: 'Live Projects', icon: '🚀' },
    { number: 30, label: 'Partner Companies', icon: '🏢' },
  ];

  return (
    <section className="stats-section" ref={ref}>
      <div className="stats-container">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-item"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -5 }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <h2>{isInView ? stat.number : 0}+</h2>
            <p>{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;