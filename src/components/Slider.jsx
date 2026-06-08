import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Slider = () => {
  const slides = [
    { id: 1, title: 'Web Development', desc: 'Master MERN Stack', color: '#4A90E2' },
    { id: 2, title: 'Mobile Development', desc: 'React Native Expert', color: '#E24A4A' },
    { id: 3, title: 'Data Science', desc: 'AI & Machine Learning', color: '#50C878' },
    { id: 4, title: 'Cloud Computing', desc: 'AWS & Azure', color: '#9B59B6' },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="slider-section">
      <h2>Popular Internship Domains</h2>
      <div className="slider-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="slide"
            style={{ backgroundColor: slides[current].color }}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <h3>{slides[current].title}</h3>
            <p>{slides[current].desc}</p>
          </motion.div>
        </AnimatePresence>

        <div className="slider-controls">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${current === index ? 'active' : ''}`}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Slider;