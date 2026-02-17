import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-section">
      <div className="about-container">
        <h1 className="page-title">About Me</h1>

        <div className="about-content">
          <div className="about-intro">
            <p>
              I'm a passionate Full Stack Developer and AI enthusiast with a strong foundation in
              computer science. I love building innovative applications that solve real-world problems
              and exploring the intersection of web development and artificial intelligence.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <h3>Education</h3>
              <div className="education-item">
                <h4>Bachelor of Technology in ECE</h4>
                <p className="institution">Ballari Institute of Technology and Management</p>
                <p className="year">2022 - 2026</p>
                <p className="details">
                  Specialized in AI/ML and Web Development. CGPA: 9.44/10
                </p>
              </div>
            </div>

            <div className="about-card">
              <h3>Career Objective</h3>
              <p>
                To build cutting-edge, user-centric web applications and AI solutions that make a
                positive impact. I'm committed to continuous learning, staying updated with emerging
                technologies, and collaborating with teams to deliver exceptional results.
              </p>
            </div>

            <div className="about-card">
              <h3>Technologies Interested In</h3>
              <ul className="tech-list">
                <li>React & Modern JavaScript</li>
                <li>Python & Machine Learning</li>
                <li>Computer Vision</li>
                <li>Cloud Technologies (AWS, GCP)</li>
                
              </ul>
            </div>

            <div className="about-card">
              <h3>Why Hire Me?</h3>
              <ul className="benefits-list">
                <li>✨ Problem-solving mindset</li>
                <li>⚡ Fast learner and adaptable</li>
                <li>🤝 Strong team collaboration</li>
                <li>📚 Continuous self-improvement</li>
                <li>💻 Production-ready code</li>
                <li>🎯 Deadline-driven delivery</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
