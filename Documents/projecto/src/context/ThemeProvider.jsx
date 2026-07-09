import { useState, useEffect, useCallback } from 'react';
import { ThemeContext } from './themeContext';

/**
 * Proveedor del tema que persiste la preferencia en localStorage
 */
export const ThemeProvider = ({ children }) => {
  // Inicializa el tema desde localStorage o por defecto 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('pokemon-theme') || 'light';
  });

  // Sincroniza el tema con localStorage y el atributo data-theme en <html>
  useEffect(() => {
    localStorage.setItem('pokemon-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Alterna entre claro y oscuro
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
