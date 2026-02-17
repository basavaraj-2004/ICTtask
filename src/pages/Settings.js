import React, { useContext } from 'react';
import { ThemeContext } from '../ThemeContext';
import './Settings.css';

const Settings = () => {
  const { isDarkMode, toggleDarkMode, themeColor, changeThemeColor } = useContext(ThemeContext);

  const themeColors = [
    { id: 'blue', label: 'Blue', color: '#3b82f6' },
    { id: 'purple', label: 'Purple', color: '#8b5cf6' },
    { id: 'green', label: 'Green', color: '#10b981' },
    { id: 'red', label: 'Red', color: '#ef4444' },
    { id: 'pink', label: 'Pink', color: '#ec4899' },
    { id: 'orange', label: 'Orange', color: '#f97316' },
  ];

  return (
    <div className="settings-section">
      <div className="settings-container">
        <h1 className="page-title">Settings</h1>

        <p className="settings-intro">
          Customize your portfolio experience with theme preferences and display settings.
        </p>

        <div className="settings-grid">
          {/* Dark Mode Setting */}
          <div className="settings-card">
            <h2 className="settings-card-title">🌙 Theme Mode</h2>
            <p className="settings-description">
              Toggle between light and dark mode for a comfortable viewing experience.
            </p>

            <div className="theme-mode-toggle">
              <button
                className={`mode-button ${!isDarkMode ? 'active' : ''}`}
                onClick={() => !isDarkMode && toggleDarkMode()}
              >
                ☀️ Light Mode
              </button>
              <button
                className={`mode-button ${isDarkMode ? 'active' : ''}`}
                onClick={() => isDarkMode && toggleDarkMode()}
              >
                🌙 Dark Mode
              </button>
            </div>

            <p className="current-setting">
              Current: <strong>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</strong>
            </p>
          </div>

          {/* Color Theme Setting */}
          <div className="settings-card">
            <h2 className="settings-card-title">🎨 Accent Color</h2>
            <p className="settings-description">
              Choose your preferred accent color theme for the portfolio.
            </p>

            <div className="color-picker">
              {themeColors.map((colorOption) => (
                <button
                  key={colorOption.id}
                  className={`color-option ${themeColor === colorOption.id ? 'selected' : ''}`}
                  style={{ backgroundColor: colorOption.color }}
                  onClick={() => changeThemeColor(colorOption.id)}
                  title={colorOption.label}
                >
                  {themeColor === colorOption.id && '✓'}
                </button>
              ))}
            </div>

            <p className="current-setting">
              Current: <strong>{themeColors.find((c) => c.id === themeColor)?.label}</strong>
            </p>
          </div>

          {/* Display Settings */}
          <div className="settings-card">
            <h2 className="settings-card-title">⚙️ Display</h2>
            <p className="settings-description">
              Adjust display settings for optimal viewing.
            </p>

            <div className="display-options">
              <div className="option">
                <input type="checkbox" id="animations" defaultChecked />
                <label htmlFor="animations">Enable Smooth Animations</label>
              </div>
              <div className="option">
                <input type="checkbox" id="shadows" defaultChecked />
                <label htmlFor="shadows">Show Box Shadows</label>
              </div>
              <div className="option">
                <input type="checkbox" id="hover-effects" defaultChecked />
                <label htmlFor="hover-effects">Enable Hover Effects</label>
              </div>
            </div>
          </div>

          {/* Information */}
          <div className="settings-card">
            <h2 className="settings-card-title">ℹ️ About</h2>
            <div className="info-list">
              <p>
                <strong>Portfolio Version:</strong> 1.0.0
              </p>
              <p>
                <strong>Built with:</strong> React, CSS3, React Router
              </p>
              <p>
                <strong>Last Updated:</strong> 13 February 2026
              </p>
              <p>
                <strong>Developer:</strong> J Basavaraj
              </p>
            </div>
          </div>
        </div>

        {/* Settings Info Box */}
        <div className="settings-info-box">
          <h3>💾 Settings Storage</h3>
          <p>
            Your preferences are automatically saved in your browser's local storage. They will persist
            even after closing the browser. If you clear your browser data, your settings will be reset
            to defaults.
          </p>

          <button className="btn-reset" onClick={() => {
            if (window.confirm('Are you sure you want to reset settings to default?')) {
              localStorage.removeItem('isDarkMode');
              localStorage.removeItem('themeColor');
              window.location.reload();
            }
          }}>
            Reset Settings to Default
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
