import { useParams, useNavigate } from 'react-router-dom';
import { usePokemonDetail } from '../hooks/usePokemonDetail';
import { useFavorites } from '../hooks/useFavorites';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

// Nombre en español de cada estadística
const STAT_NAMES = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'Ataque Esp.',
  'special-defense': 'Defensa Esp.',
  speed: 'Velocidad',
};

/**
 * Página de detalle de un Pokémon individual
 * Muestra estadísticas, peso, altura y opciones de favorito
 */
const Detail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pokemon, loading, error } = usePokemonDetail(id);
  const { addFavorite, removeFavorite, updateNote, favorites } = useFavorites();

  if (loading) return <Spinner mensaje="Cargando detalle..." />;
  if (error) return <ErrorMessage mensaje={error} />;
  if (!pokemon) return <ErrorMessage mensaje="Pokémon no encontrado" />;

  const fav = favorites.find((f) => f.id === pokemon.id);
  const esFavorito = !!fav;
  const notaActual = fav?.note || '';

  const handleToggleFav = () => {
    if (esFavorito) {
      removeFavorite(pokemon.id);
    } else {
      addFavorite({
        id: pokemon.id,
        name: pokemon.name,
        sprites: pokemon.sprites,
        types: pokemon.types,
      });
    }
  };

  // Mapea las estadísticas ordenadas en el orden deseado
  const statOrder = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
  const stats = statOrder
    .map((name) => {
      const stat = pokemon.stats?.find((s) => s.stat.name === name);
      return stat ? { name, value: stat.base_stat, label: STAT_NAMES[name] } : null;
    })
    .filter(Boolean);

  return (
    <div className="page detail-page">
      <button className="btn btn-back" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className="detail-header">
        <div className="detail-image">
          <img
            src={pokemon.sprites?.other?.['official-artwork']?.front_default
              || pokemon.sprites?.front_default}
            alt={pokemon.name}
          />
        </div>

        <div className="detail-info">
          <h1>{pokemon.name}</h1>
          <span className="detail-id">#{String(pokemon.id).padStart(3, '0')}</span>

          {/* Tipos del Pokémon */}
          <div className="detail-types">
            {pokemon.types?.map((t) => (
              <span key={t.type.name} className="type-badge">
                {t.type.name}
              </span>
            ))}
          </div>

          {/* Peso y altura */}
          <div className="detail-measures">
            <div className="measure">
              <span className="measure-label">Peso</span>
              <span className="measure-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
            </div>
            <div className="measure">
              <span className="measure-label">Altura</span>
              <span className="measure-value">{(pokemon.height / 10).toFixed(1)} m</span>
            </div>
          </div>

          <button
            className={`btn btn-fav ${esFavorito ? 'fav-active' : ''}`}
            onClick={handleToggleFav}
          >
            {esFavorito ? '★ Eliminar de favoritos' : '☆ Agregar a favoritos'}
          </button>
        </div>
      </div>

      {/* Estadísticas base con barras de progreso */}
      <div className="detail-stats">
        <h2>Estadísticas base</h2>
        {stats.map((stat) => (
          <div key={stat.name} className="stat-row">
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
            <div className="stat-bar-container">
              <div
                className="stat-bar"
                style={{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Nota personal (solo si es favorito) */}
      {esFavorito && (
        <div className="detail-note">
          <h2>Nota personal</h2>
          <textarea
            className="note-input"
            defaultValue={notaActual}
            placeholder="Escribe una nota sobre este Pokémon..."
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
