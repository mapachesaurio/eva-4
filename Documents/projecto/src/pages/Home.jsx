import { usePokemonList } from '../hooks/usePokemonList';
import { useFavorites } from '../hooks/useFavorites';
import PokemonCard from '../components/PokemonCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

/**
 * Página principal que muestra el listado paginado de Pokémon
 */
const Home = () => {
  const { pokemon, loading, error, loadMore, hasMore } = usePokemonList();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  // Alterna entre agregar y eliminar favoritos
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

  return (
    <div className="page home-page">
      <h1>Pokédex</h1>
      <p className="subtitle">Explora el mundo Pokémon</p>

      {error && (
        <ErrorMessage mensaje={error} onReintentar={loadMore} />
      )}

      <div className="pokemon-grid">
        {pokemon.map((poke) => (
          <PokemonCard
            key={poke.id}
            pokemon={poke}
            isFavorite={isFavorite(poke.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>

      {loading && <Spinner mensaje="Cargando Pokémon..." />}

      {hasMore && !loading && (
        <div className="load-more-container">
          <button className="btn btn-primary btn-large" onClick={loadMore}>
            Cargar más
          </button>
        </div>
      )}

      {!hasMore && !loading && pokemon.length > 0 && (
        <p className="end-message">¡Todos los Pokémon han sido cargados!</p>
      )}
    </div>
  );
};

export default Home;
