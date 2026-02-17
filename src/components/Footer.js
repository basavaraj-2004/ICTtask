import React, { useContext } from 'react';
import { ThemeContext } from '../ThemeContext';
import './Footer.css';

const Footer = () => {
  const { isDarkMode } = useContext(ThemeContext);
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`footer ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="footer-container">
        <p>&copy; {currentYear} My Portfolio. All rights reserved.</p>
        <p>Designed and built with React | Fully Responsive</p>
      </div>
    </footer>
  );
};

export default Footer;
