import React from 'react';
import { Link } from 'react-router-dom';
import ImageCarousel from '../components/ImageCarousel';
import './Home.css';

const Home = () => {
  return (
    <div className="home-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="name-highlight">J Basavaraj</span>
          </h1>
          <p className="hero-subtitle">Full Stack Developer | AI Enthusiast</p>
          <p className="hero-description">
            I'm passionate about building beautiful, responsive web applications and exploring
            artificial intelligence. I combine creativity with technical expertise to create
            meaningful digital experiences.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              View My Projects
            </Link>
          </div>
        </div>

        <div className="hero-animation">
          <ImageCarousel />
        </div>
      </div>

      <section className="features-section">
        <h2>Why Work With Me?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Innovative Solutions</h3>
            <p>I create cutting-edge solutions that solve real-world problems with modern technologies.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Every project I build is fully responsive and optimized for all devices and screen sizes.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>High Performance</h3>
            <p>I prioritize speed and efficiency in every application I develop for the best user experience.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Clean Code</h3>
            <p>I write maintainable, clean code following best practices and industry standards.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
