import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ title, description, techStack, githubLink, liveLink }) => {
  return (
    <div className="project-card">
      <div className="project-card-inner">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>

        <div className="project-card-tech-stack">
          {techStack.map((tech, index) => (
            <span key={index} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-links">
          {githubLink && (
            <a
              href={githubLink}
              className="project-link github-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          )}
          {liveLink && (
            <a
              href={liveLink}
              className="project-link live-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
