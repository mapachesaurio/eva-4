import { useContext } from 'react';
import { ThemeContext } from '../context/themeContext';

/**
 * Botón para alternar entre tema claro y oscuro
 * Consume el ThemeContext para obtener el estado y la función toggle
 */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      className="btn theme-toggle"
      onClick={toggleTheme}
      aria-label={`Cambiar a tema ${theme === 'light' ? 'oscuro' : 'claro'}`}
      title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};

export default ThemeToggle;
