// src/hooks/useTheme.js
import { useState, useEffect } from 'react';

export const useTheme = () => {
  // Default to dark theme or whatever you prefer
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    // Apply the theme to the <html> tag for DaisyUI
    document.documentElement.setAttribute('data-theme', theme);
    // Save to local storage so it persists on refresh
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return { theme, toggleTheme };
};