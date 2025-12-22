import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Theme Context
const ThemeContext = createContext();

// Initial theme state
const initialTheme = {
  mode: 'light', // 'light' or 'dark'
  primaryColor: '#1a237e', // Royal Blue
  secondaryColor: '#d4af37', // Gold
  accentColor: '#0d1443', // Deep Navy
  fontFamily: {
    heading: "'Playfair Display', serif",
    body: "'Cormorant Garamond', serif",
    subtle: "'Montserrat', sans-serif",
  },
  borderRadius: '0px', // Luxury square edges
  spacingUnit: '1rem',
  shadows: {
    small: '0 2px 10px rgba(0, 0, 0, 0.08)',
    medium: '0 5px 20px rgba(0, 0, 0, 0.12)',
    large: '0 15px 40px rgba(0, 0, 0, 0.2)',
  },
};

// Theme Provider Component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Try to load theme from localStorage
    const savedTheme = localStorage.getItem('haraJewelsTheme');
    return savedTheme ? JSON.parse(savedTheme) : initialTheme;
  });

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('haraJewelsTheme', JSON.stringify(theme));
    
    // Update CSS variables
    updateCSSVariables(theme);
  }, [theme]);

  // Update CSS variables based on theme
  const updateCSSVariables = (theme) => {
    const root = document.documentElement;
    
    // Set CSS variables
    root.style.setProperty('--primary-color', theme.primaryColor);
    root.style.setProperty('--secondary-color', theme.secondaryColor);
    root.style.setProperty('--accent-color', theme.accentColor);
    root.style.setProperty('--font-heading', theme.fontFamily.heading);
    root.style.setProperty('--font-body', theme.fontFamily.body);
    root.style.setProperty('--font-subtle', theme.fontFamily.subtle);
    root.style.setProperty('--border-radius', theme.borderRadius);
    root.style.setProperty('--spacing-unit', theme.spacingUnit);
    
    // Update body class for dark mode
    if (theme.mode === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  // Toggle theme mode (light/dark)
  const toggleTheme = () => {
    setTheme(prev => ({
      ...prev,
      mode: prev.mode === 'light' ? 'dark' : 'light',
    }));
  };

  // Update primary color
  const updatePrimaryColor = (color) => {
    setTheme(prev => ({
      ...prev,
      primaryColor: color,
    }));
  };

  // Update secondary color
  const updateSecondaryColor = (color) => {
    setTheme(prev => ({
      ...prev,
      secondaryColor: color,
    }));
  };

  // Reset to default theme
  const resetTheme = () => {
    setTheme(initialTheme);
  };

  // Get theme colors for specific elements
  const getThemeColors = () => {
    if (theme.mode === 'dark') {
      return {
        background: '#0a0a0a',
        surface: '#1a1a1a',
        text: '#ffffff',
        textSecondary: '#b0b0b0',
        border: '#333333',
      };
    }
    
    return {
      background: '#ffffff',
      surface: '#f8f9fa',
      text: '#333333',
      textSecondary: '#666666',
      border: '#e0e0e0',
    };
  };

  // Check if dark mode is active
  const isDarkMode = () => theme.mode === 'dark';

  // Theme context value
  const themeContextValue = {
    theme,
    toggleTheme,
    updatePrimaryColor,
    updateSecondaryColor,
    resetTheme,
    getThemeColors,
    isDarkMode,
  };

  return (
    <ThemeContext.Provider value={themeContextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// CSS for dark mode
const darkModeCSS = `
  .dark-mode {
    background-color: #0a0a0a;
    color: #ffffff;
  }
  
  .dark-mode .card {
    background-color: #1a1a1a;
    border-color: #333333;
  }
  
  .dark-mode input,
  .dark-mode textarea,
  .dark-mode select {
    background-color: #1a1a1a;
    color: #ffffff;
    border-color: #333333;
  }
  
  .dark-mode .header {
    background-color: rgba(26, 26, 26, 0.95);
  }
`;

// Add dark mode CSS to document
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = darkModeCSS;
  document.head.appendChild(style);
}