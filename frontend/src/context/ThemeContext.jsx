import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState(() => {
    // Load from localStorage or default to white
    const saved = localStorage.getItem('themeMode');
    return saved || 'white';
  });

  useEffect(() => {
    // Apply theme mode to document
    document.documentElement.setAttribute('data-theme', themeMode);
    
    // Add smooth transition class to body for theme switching
    document.body.classList.add('theme-transitioning');
    
    // Set CSS variables based on theme mode
    if (themeMode === 'white') {
      // White monochrome theme
      document.documentElement.style.setProperty('--theme-bg-primary', '#ffffff');
      document.documentElement.style.setProperty('--theme-bg-secondary', '#f5f5f5');
      document.documentElement.style.setProperty('--theme-bg-tertiary', '#e5e5e5');
      document.documentElement.style.setProperty('--theme-text-primary', '#000000');
      document.documentElement.style.setProperty('--theme-text-secondary', '#333333');
      document.documentElement.style.setProperty('--theme-text-tertiary', '#666666');
      document.documentElement.style.setProperty('--theme-border', 'rgba(0, 0, 0, 0.2)');
      document.documentElement.style.setProperty('--theme-border-light', 'rgba(0, 0, 0, 0.1)');
      document.documentElement.style.setProperty('--theme-border-dark', 'rgba(0, 0, 0, 0.3)');
      document.documentElement.style.setProperty('--theme-overlay', 'rgba(0, 0, 0, 0.05)');
      document.documentElement.style.setProperty('--theme-shadow', 'rgba(0, 0, 0, 0.1)');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
    } else {
      // Dark monochrome theme
      document.documentElement.style.setProperty('--theme-bg-primary', '#000000');
      document.documentElement.style.setProperty('--theme-bg-secondary', '#0a0a0a');
      document.documentElement.style.setProperty('--theme-bg-tertiary', '#1a1a1a');
      document.documentElement.style.setProperty('--theme-text-primary', '#ffffff');
      document.documentElement.style.setProperty('--theme-text-secondary', '#cccccc');
      document.documentElement.style.setProperty('--theme-text-tertiary', '#999999');
      document.documentElement.style.setProperty('--theme-border', 'rgba(255, 255, 255, 0.2)');
      document.documentElement.style.setProperty('--theme-border-light', 'rgba(255, 255, 255, 0.1)');
      document.documentElement.style.setProperty('--theme-border-dark', 'rgba(255, 255, 255, 0.3)');
      document.documentElement.style.setProperty('--theme-overlay', 'rgba(255, 255, 255, 0.05)');
      document.documentElement.style.setProperty('--theme-shadow', 'rgba(255, 255, 255, 0.1)');
      document.body.style.backgroundColor = '#000000';
      document.body.style.color = '#ffffff';
    }
    
    // Remove transition class after transition completes
    const timer = setTimeout(() => {
      document.body.classList.remove('theme-transitioning');
    }, 500);
    
    // Save to localStorage
    localStorage.setItem('themeMode', themeMode);
    
    return () => clearTimeout(timer);
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeMode(prev => prev === 'dark' ? 'white' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ themeMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
