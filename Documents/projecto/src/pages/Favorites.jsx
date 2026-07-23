import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import PokemonCard from '../components/PokemonCard';
import FavoriteForm from '../components/FavoriteForm';

const Favorites = () => {
  const navigate = useNavigate();
  const { favorites, removeFavorite, isFavorite, addFavorite, updateNote } = useFavorites();

  const handleToggleFavorite = (creature) => {
    if (isFavorite(creature.id)) {
      removeFavorite(creature.id);
    } else {
      addFavorite(creature);
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="page favorites-page">
        <h1>Mis Favoritos</h1>
        <div className="empty-state">
          <p>No tienes criaturas favoritas aún.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Explorar Criaturas
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page favorites-page">
      <h1>Mis Favoritos ({favorites.length})</h1>

      <div className="pokemon-grid">
        {favorites.map((creature) => (
          <div key={creature.id} className="favorite-item">
            <PokemonCard
              pokemon={creature}
              isFavorite={true}
              onToggleFavorite={handleToggleFavorite}
            />
            <FavoriteForm
              id={creature.id}
              noteActual={creature.note}
              onSave={updateNote}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
