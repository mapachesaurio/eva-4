import { useParams, useNavigate } from 'react-router-dom';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import { useFavorites } from '../hooks/useFavorites';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const STAT_LABELS = {
  health: 'Salud',
  stamina: 'Resistencia',
  oxygen: 'Oxígeno',
  food: 'Comida',
  weight: 'Peso',
  melee: 'Daño',
  speed: 'Velocidad',
};

const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pokemon, loading, error } = usePokemonDetail(id);
  const { addFavorite, removeFavorite, updateNote, favorites } = useFavorites();

  if (loading) return <Spinner mensaje="Cargando detalle..." />;
  if (error) return <ErrorMessage mensaje={error} />;
  if (!pokemon) return <ErrorMessage mensaje="Criatura no encontrada" />;

  const fav = favorites.find((f) => f.id === pokemon.id);
  const esFavorito = !!fav;
  const notaActual = fav?.note || '';

  const handleToggleFav = () => {
    if (esFavorito) {
      removeFavorite(pokemon.id);
    } else {
      addFavorite(pokemon);
    }
  };

  return (
    <div className="page detail-page">
      <button className="btn btn-back" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className="detail-header">
        <div className="detail-image">
          <img src={pokemon.image} alt={pokemon.name} />
        </div>

        <div className="detail-info">
          <h1>{pokemon.name}</h1>

          <div className="detail-badges">
            <span className="detail-badge diet">{pokemon.diet}</span>
            <span className="detail-badge temperament">{pokemon.temperament}</span>
            <span className="detail-badge habitat">{pokemon.habitat}</span>
          </div>

          <div className="detail-traits">
            {pokemon.tameable && <span className="trait-yes">✓ Domable</span>}
            {!pokemon.tameable && <span className="trait-no">✗ No domable</span>}
            {pokemon.rideable && <span className="trait-yes">✓ Montable</span>}
            {!pokemon.rideable && <span className="trait-no">✗ No montable</span>}
            {pokemon.breedable && <span className="trait-yes">✓ Criable</span>}
            {!pokemon.breedable && <span className="trait-no">✗ No criable</span>}
          </div>

          {pokemon.saddleLevel > 0 && (
            <p className="saddle-info">Nivel de montura: {pokemon.saddleLevel}</p>
          )}

          <p className="detail-description">{pokemon.description}</p>

          <button
            className={`btn btn-fav ${esFavorito ? 'fav-active' : ''}`}
            onClick={handleToggleFav}
          >
            {esFavorito ? '★ Eliminar de favoritos' : '☆ Agregar a favoritos'}
          </button>
        </div>
      </div>

      <div className="detail-stats">
        <h2>Estadísticas base</h2>
        <div className="stats-grid">
          {Object.entries(pokemon.stats || {}).map(([key, value]) => (
            <div key={key} className="stat-item">
              <span className="stat-label">{STAT_LABELS[key] || key}</span>
              <span className="stat-value">{value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      {esFavorito && (
        <div className="detail-note">
          <h2>Nota personal</h2>
          <textarea
            className="note-input"
            defaultValue={notaActual}
            placeholder="Escribe una nota sobre esta criatura..."
            rows={3}
            onBlur={(e) => updateNote(pokemon.id, e.target.value)}
          />
          <p className="note-hint">La nota se guarda automáticamente al salir del campo</p>
        </div>
      )}
    </div>
  );
};

export default Detail;
