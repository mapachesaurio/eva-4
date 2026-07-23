import { usePokemonList } from '../hooks/usePokemonList';
import { useFavorites } from '../hooks/useFavorites';
import PokemonCard from '../components/PokemonCard';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {
  const { pokemon, loading, error, loadMore, hasMore } = usePokemonList();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const handleToggleFavorite = (creature) => {
    if (isFavorite(creature.id)) {
      removeFavorite(creature.id);
    } else {
      addFavorite(creature);
    }
  };

  return (
    <div className="page home-page">
      <h1>ARKédex</h1>
      <p className="subtitle">Explora las criaturas de ARK: Survival Evolved</p>

      {error && <ErrorMessage mensaje={error} onReintentar={loadMore} />}

      <div className="pokemon-grid">
        {pokemon.map((creature) => (
          <PokemonCard
            key={creature.id}
            pokemon={creature}
            isFavorite={isFavorite(creature.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>

      {loading && <Spinner mensaje="Cargando criaturas..." />}

      {hasMore && !loading && (
        <div className="load-more-container">
          <button className="btn btn-primary btn-large" onClick={loadMore}>
            Cargar más
          </button>
        </div>
      )}

      {!hasMore && !loading && pokemon.length > 0 && (
        <p className="end-message">¡Todas las criaturas han sido cargadas!</p>
      )}
    </div>
  );
};

export default Home;
