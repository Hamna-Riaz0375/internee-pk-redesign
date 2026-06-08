import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Ali Raza',
      role: 'Frontend Developer at Devsinc',
      text: 'The internship program at internee.pk transformed my career! Got hands-on experience with real projects.',
      rating: 5,
      image: '👨‍💻'
    },
    {
      name: 'Sara Khan',
      role: 'AI Engineer at Systems Ltd',
      text: 'Best decision ever! The mentors are amazing and the projects are industry-relevant.',
      rating: 5,
      image: '👩‍💻'
    },
    {
      name: 'Usman Chaudhry',
      role: 'Full Stack Developer',
      text: 'Within 3 months, I went from beginner to job-ready. Highly recommended!',
      rating: 5,
      image: '🧑‍💻'
    }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [testimonials.length]); // ✅ Fixed: Added testimonials.length as dependency

  return (
    <section className="testimonials-section">
      <h2 className="section-title">
        <span className="gradient-text">⭐ Success Stories</span>
      </h2>
      
      <div className="testimonial-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="testimonial-card"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <div className="testimonial-image">{testimonials[current].image}</div>
            <p className="testimonial-text">"{testimonials[current].text}"</p>
            <h4>{testimonials[current].name}</h4>
            <p className="testimonial-role">{testimonials[current].role}</p>
            <div className="rating">
              {'⭐'.repeat(testimonials[current].rating)}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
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

export default Testimonials;