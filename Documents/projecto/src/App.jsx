import { Routes, Route, Link } from 'react-router-dom';
import ThemeToggle from './components/ThemeToggle';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Favorites from './pages/Favorites';

/**
 * Componente principal de la aplicación
 * Define el layout global (navbar) y las rutas
 */
function App() {
  return (
    <div className="app">
      {/* Barra de navegación superior */}
      <nav className="navbar">
        <Link to="/" className="nav-brand">Pokédex</Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Inicio</Link>
          <Link to="/favoritos" className="nav-link">Favoritos</Link>
        </div>
        <ThemeToggle />
      </nav>

      {/* Contenido principal según la ruta */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:id" element={<Detail />} />
          <Route path="/favoritos" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
