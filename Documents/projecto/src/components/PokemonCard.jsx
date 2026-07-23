import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';

const DIET_COLORS = {
  Carnivore: '#e74c3c',
  Herbivore: '#27ae60',
  Omnivore: '#f39c12',
};

const PokemonCard = ({ pokemon, isFavorite, onToggleFavorite }) => {
  const navigate = useNavigate();

  return (
    <div className="pokemon-card">
      <div className="card-image">
        <img
          src={pokemon.image}
          alt={pokemon.name}
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </div>

      <h3 className="card-name">{pokemon.name}</h3>

      <div className="card-types">
        <span
          className="type-badge"
          style={{ backgroundColor: DIET_COLORS[pokemon.diet] || '#999' }}
        >
          {pokemon.diet}
        </span>
        <span className="type-badge habitat-badge">
          {pokemon.habitat}
        </span>
      </div>

      <div className="card-traits">
        {pokemon.rideable && <span className="trait">Montable</span>}
        {pokemon.tameable && <span className="trait">Domable</span>}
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
    diet: PropTypes.string,
    habitat: PropTypes.string,
    rideable: PropTypes.bool,
    tameable: PropTypes.bool,
    image: PropTypes.string,
  }).isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
};

export default PokemonCard;
