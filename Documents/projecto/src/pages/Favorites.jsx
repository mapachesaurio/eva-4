import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import PokemonCard from '../components/PokemonCard';
import FavoriteForm from '../components/FavoriteForm';

/**
 * Página que lista los Pokémon marcados como favoritos
 * Permite editar notas personales y eliminar favoritos
 */
const Favorites = () => {
  const navigate = useNavigate();
  const { favorites, removeFavorite, isFavorite, addFavorite, updateNote } = useFavorites();

  // Alterna el estado de favorito
  const handleToggleFavorite = (poke) => {
    if (isFavorite(poke.id)) {
      removeFavorite(poke.id);
    } else {
      addFavorite({
        id: poke.id,
        name: poke.name,
        sprites: poke.sprites,
        types: poke.types,
      });
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="page favorites-page">
        <h1>Mis Favoritos</h1>
        <div className="empty-state">
          <p>No tienes Pokémon favoritos aún.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Explorar Pokémon
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page favorites-page">
      <h1>Mis Favoritos ({favorites.length})</h1>

      <div className="pokemon-grid">
        {favorites.map((poke) => (
          <div key={poke.id} className="favorite-item">
            <PokemonCard
              pokemon={poke}
              isFavorite={true}
              onToggleFavorite={handleToggleFavorite}
            />
            <FavoriteForm
              id={poke.id}
              noteActual={poke.note}
              onSave={updateNote}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
