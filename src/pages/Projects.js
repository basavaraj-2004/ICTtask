import React from 'react';
import ProjectCard from '../components/ProjectCard';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'AI Eyes on Security',
      description:
        'An advanced security system that uses computer vision to detect and identify unauthorized intruders in real-time. Features live video processing, instant alerts, and detailed logging.',
      techStack: ['Python', 'OpenCV', 'TensorFlow', 'Deep Learning', 'Flask'],
      githubLink: 'https://github.com/basavaraj-2004/AI-Eyes-On-Security.git',
      liveLink: '',
    },
    {
      id: 2,
      title: 'Driver Drowsiness Detection System',
      description:
        'A safety application that monitors driver alertness using computer vision and facial recognition. Provides real-time alerts when drowsiness is detected to prevent accidents.',
      techStack: ['Python', 'OpenCV', 'MediaPipe', 'Deep Learning', 'Tkinter'],
      githubLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7331722149151301634/?originTrackingId=CJZ3KWjhSyOE1vzcP59XCQ%3D%3D',
      liveLink: '',
    },
    {
      id: 3,
      title: 'weather-app',
      description:
        'An intelligent weather application that provides real-time weather updates, forecasts, and alerts. Features a clean UI with location-based services and detailed weather information.',
      techStack: ['Python', 'OpenCV', 'TensorFlow', 'Deep Learning', 'Flask'],
      githubLink: 'https://github.com/basavaraj-2004/weather-app.git',
      liveLink: '',
    },
    
    {
      id: 5,
      title: 'Portfolio Website',
      description:
        'A modern, fully responsive portfolio website built with React. Features dark mode, smooth animations, and clean design showcasing projects, skills, and contact information.',
      techStack: ['React', 'React Router', 'CSS3', 'JavaScript ES6+', 'LocalStorage'],
      githubLink: 'https://github.com/basavaraj-2004/MyPortfolio.git',
      liveLink: 'https://basavarajportfolio.vercel.app/',
    },
   
  ];

  return (
    <div className="projects-section">
      <div className="projects-container">
        <h1 className="page-title">My Projects</h1>

        <div className="projects-intro">
          <p>
            Here are some of my recent projects showcasing my skills in web development, AI/ML,
            and computer vision. Each project demonstrates problem-solving, technical expertise,
            and attention to detail.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              techStack={project.techStack}
              githubLink={project.githubLink}
              liveLink={project.liveLink}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
