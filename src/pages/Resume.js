import React from 'react';
import './Resume.css';

const Resume = () => {
  const handleDownload = () => {
    // Direct Google Drive PDF download
    const fileId = '1ZtAsgzc8uA87qmxBA5gxxn-kFCN9nQsA';
    const downloadUrl = `https://drive.google.com/uc?id=${fileId}&export=download`;
    
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = 'J_Basavaraj_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="resume-section">
      <div className="resume-container">
        <h1 className="page-title">My Resume</h1>

        <div className="resume-header">
          <h2>J Basavaraj</h2>
          <p className="resume-subtitle">Full Stack Developer | AI Enthusiast</p>
          <div className="resume-contact">
            <span>📧 basa79750v040a@gmail.com</span>
            <span>📱 +91 7975004074</span>
            <span>📍 Hospet,Karnataka, India</span>
          </div>
        </div>

        <div className="resume-content">
          <section className="resume-section-item">
            <h3 className="resume-section-title">Professional Summary</h3>
            <p>
              Aspiring and detail-oriented student interested in Embedded Systems and IoT. Skilled in building practical projects, learning new technologies, and contributing effectively in challenging environments.
            </p>
          </section>



          <section className="resume-section-item">
            <h3 className="resume-section-title">Education</h3>
            <div className="education-item">
              <div className="education-header">
                <h4>Bachelor of Technology in ECE</h4>
                <span className="duration">2022 - 2026</span>
              </div>
              <p className="institution">Ballari Institute of Technology and Management</p>
              <p className="details">CGPA: 9.44/10</p>
            </div>
            <div className="education-item">
              <div className="education-header">
                <h4>PUC - National Composite PU College</h4>
                <span className="duration">2022</span>
              </div>
              <p className="institution">Hospet</p>
              <p className="details">Score: 93.5%</p>
            </div>
            <div className="education-item">
              <div className="education-header">
                <h4>SSLC - Little Flower School</h4>
                <span className="duration">2020</span>
              </div>
              <p className="institution">Hospet</p>
              <p className="details">Score: 94.24%</p>
            </div>
          </section>

          <section className="resume-section-item">
            <h3 className="resume-section-title">Technical Skills</h3>
            <div className="skills-categories">
              <div className="skill-category-item">
                <strong>Data Science & Machine Learning Basics</strong>
              </div>
              <div className="skill-category-item">
                <strong>Core Concepts:</strong> VLSI Basics, Embedded Systems, IoT Fundamentals
              </div>
              <div className="skill-category-item">
                <strong>Soft Skills:</strong> Problem-solving, Teamwork, Leadership
              </div>
            </div>
          </section>

          <section className="resume-section-item">
            <h3 className="resume-section-title">Projects</h3>
            <ul className="achievements-list">
              <li>Fault Detection in Transmission Lines</li>
              <li>AI Eyes on Security</li>
            </ul>
          </section>

          <section className="resume-section-item">
            <h3 className="resume-section-title">Certifications</h3>
            <ul className="achievements-list">
              <li>Python Programming - EZ Technologies</li>
              <li>Data Science - Wipro Talentnext</li>
            </ul>
          </section>
        </div>

        <div className="resume-actions">
          <button className="btn btn-primary" onClick={handleDownload}>
            📥 Download Resume (PDF)
          </button>
          <button className="btn btn-secondary" onClick={() => window.print()}>
            🖨️ Print Resume
          </button>
        </div>
      </div>
    </div>
  );
};

export default Resume;
