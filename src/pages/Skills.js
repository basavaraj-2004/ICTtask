import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React', level: 90 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'Responsive Design', level: 88 },
        { name: 'React Router', level: 85 },
        { name: 'APIs & Fetch', level: 88 },
      ],
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Python', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Express.js', level: 78 },
        { name: 'REST APIs', level: 85 },
        { name: 'Database Design', level: 75 },
        { name: 'Flask', level: 80 },
      ],
    },
    {
      category: 'AI/ML',
      skills: [
        { name: 'OpenCV', level: 85 },
        { name: 'TensorFlow', level: 80 },
        { name: 'MediaPipe', level: 88 },
        { name: 'Machine Learning', level: 78 },
        { name: 'Deep Learning', level: 80 },
        { name: 'Computer Vision', level: 85 },
      ],
    },
    {
      category: 'Cloud & Tools',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'AWS Basics', level: 70 },
        { name: 'Docker', level: 65 },
        { name: 'Linux', level: 80 },
        { name: 'VS Code', level: 95 },
        { name: 'Firebase', level: 75 },
      ],
    },
  ];

  return (
    <div className="skills-section">
      <div className="skills-container">
        <h1 className="page-title">Skills & Expertise</h1>

        <div className="skills-intro">
          <p>
            I have developed a diverse skill set across frontend development, backend technologies,
            AI/ML, and cloud services. Here's a breakdown of my technical expertise:
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{category.category}</h3>

              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <h2>Core Competencies</h2>
          <div className="competency-tags">
            <span className="competency-tag">Web Development</span>
            <span className="competency-tag">Full Stack Development</span>
            <span className="competency-tag">Computer Vision</span>
            <span className="competency-tag">Machine Learning</span>
            <span className="competency-tag">Real-Time Applications</span>
            <span className="competency-tag">Responsive Design</span>
            <span className="competency-tag">Problem Solving</span>
            <span className="competency-tag">Team Player</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
