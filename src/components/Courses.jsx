import React from 'react';
import { motion } from 'framer-motion';

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      instructor: 'Muhammad Ali',
      duration: '6 months',
      price: 'Free',
      students: '2,500+',
      rating: 4.8,
      icon: '🌐',
      topics: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
      certificate: true
    },
    {
      id: 2,
      title: 'Artificial Intelligence & ML',
      instructor: 'Dr. Fatima Khan',
      duration: '8 months',
      price: 'Free',
      students: '1,800+',
      rating: 4.9,
      icon: '🤖',
      topics: ['Python', 'NumPy', 'Pandas', 'TensorFlow', 'Neural Networks'],
      certificate: true
    },
    {
      id: 3,
      title: 'Mobile App Development',
      instructor: 'Ahmed Raza',
      duration: '5 months',
      price: 'Free',
      students: '1,200+',
      rating: 4.7,
      icon: '📱',
      topics: ['Flutter', 'Dart', 'Firebase', 'API Integration'],
      certificate: true
    },
    {
      id: 4,
      title: 'Cloud Computing with AWS',
      instructor: 'Sara Ahmed',
      duration: '4 months',
      price: 'Free',
      students: '900+',
      rating: 4.8,
      icon: '☁️',
      topics: ['AWS EC2', 'S3', 'Lambda', 'Docker', 'Kubernetes'],
      certificate: true
    },
    {
      id: 5,
      title: 'Data Science & Analytics',
      instructor: 'Usman Chaudhry',
      duration: '6 months',
      price: 'Free',
      students: '1,500+',
      rating: 4.9,
      icon: '📊',
      topics: ['Statistics', 'Python', 'SQL', 'Tableau', 'Power BI'],
      certificate: true
    },
    {
      id: 6,
      title: 'Cybersecurity Fundamentals',
      instructor: 'Zain Malik',
      duration: '4 months',
      price: 'Free',
      students: '700+',
      rating: 4.7,
      icon: '🔒',
      topics: ['Network Security', 'Cryptography', 'Ethical Hacking', 'Security+'],
      certificate: true
    }
  ];

  return (
    <section className="courses-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="page-title">
            <span className="gradient-text">📚 Free Certified Courses</span>
          </h1>
          <p className="page-subtitle">
            Industry-relevant courses taught by experts 🎓
          </p>
        </motion.div>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              className="course-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="course-icon">{course.icon}</div>
              <h3>{course.title}</h3>
              
              <div className="instructor">
                <span>👨‍🏫 {course.instructor}</span>
              </div>
              
              <div className="course-stats">
                <div className="stat">
                  <span>⏰ {course.duration}</span>
                </div>
                <div className="stat">
                  <span>👥 {course.students}</span>
                </div>
                <div className="stat">
                  <span>⭐ {course.rating}</span>
                </div>
              </div>
              
              <div className="topics">
                {course.topics.slice(0, 3).map((topic, i) => (
                  <span key={i} className="topic-tag">{topic}</span>
                ))}
                {course.topics.length > 3 && (
                  <span className="topic-tag">+{course.topics.length - 3} more</span>
                )}
              </div>
              
              <div className="course-footer">
                <div className="price-tag">
                  <span className="free-badge">💰 {course.price}</span>
                </div>
                {course.certificate && (
                  <div className="certificate-badge">
                    <span>📜 Certificate Included</span>
                  </div>
                )}
              </div>
              
              <motion.button
                className="enroll-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => alert(`🎉 Enrolled in ${course.title}! Check your email for details.`)}
              >
                Enroll Now ✨
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;