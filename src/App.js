import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Internships from './components/Internships';
import Courses from './components/Courses';
import Success from './components/Success';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './App.css';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div className="App">
      <motion.div className="progress-bar" style={{ scaleX }} />
      <Navbar />
      
      {/* Home Section */}
      <section id="home">
        <Hero />
      </section>
      
      {/* Internships Section */}
      <section id="internships">
        <Internships />
      </section>
      
      {/* Courses Section */}
      <section id="courses">
        <Courses />
      </section>
      
      {/* Success Section */}
      <section id="success">
        <Success />
      </section>
      
      {/* Contact Section */}
      <section id="contact">
        <ContactForm />
      </section>
      
      <Footer />
    </div>
  );
}

export default App;