import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

// Mapa de colores para cada tipo de Pokémon
const TYPE_COLORS = {
  normal: '#A8A77A', fire: '#EE8130', water: '#6390F0',
  electric: '#F7D02C', grass: '#7AC74C', ice: '#96D9D6',
  fighting: '#C22E28', poison: '#A33EA1', ground: '#E2BF65',
  flying: '#A98FF3', psychic: '#F95587', bug: '#A6B91A',
  rock: '#B6A136', ghost: '#735797', dragon: '#6F35FC',
  dark: '#705746', steel: '#B7B7CE', fairy: '#D685AD',
};

/**
 * Tarjeta de Pokémon individual para el listado
 * Muestra imagen, nombre, tipos y botones de acción
 */
const PokemonCard = ({ pokemon, isFavorite, onToggleFavorite }) => {
  const navigate = useNavigate();

  const tipos = pokemon.types?.map((t) => t.type.name) || [];

  return (
    <div className="pokemon-card">
      <div className="card-image">
        <img
          src={pokemon.sprites?.other?.['official-artwork']?.front_default
            || pokemon.sprites?.front_default
            || '/fallback.png'}
          alt={pokemon.name}
          loading="lazy"
        />
      </div>

      <h3 className="card-name">{pokemon.name}</h3>

      {/* Lista de tipos con color según el tipo */}
      <div className="card-types">
        {tipos.map((tipo) => (
          <span
            key={tipo}
            className="type-badge"
            style={{ backgroundColor: TYPE_COLORS[tipo] || '#999' }}
          >
            {tipo}
          </span>
        ))}
      </div>

      <div className="card-actions">
        <button
          className="btn btn-primary"
          onClick={() => navigate(`/pokemon/${pokemon.id}`)}
        >
          Ver más
        </button>
        <button
          className={`btn btn-fav ${isFavorite ? 'fav-active' : ''}`}
          onClick={() => onToggleFavorite(pokemon)}
          aria-label={isFavorite ? 'Eliminar de favoritos' : 'Agregar a favoritos'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
    </div>
  );
};

PokemonCard.propTypes = {
  pokemon: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    types: PropTypes.array,
    sprites: PropTypes.object,
  }).isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
};

export default PokemonCard;
