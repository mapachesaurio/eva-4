import { useState, useEffect, useCallback } from 'react';
import { getCreatureList } from '../api/pokemonApi';

/**
 * Hook personalizado para obtener la lista paginada de criaturas ARK
 */
export const usePokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      const data = await getCreatureList(pokemon.length, 20);
      setPokemon((prev) => [...prev, ...data.results]);
      setHasMore(data.hasMore);
    } catch (err) {
      setError(err.message || 'Error al cargar criaturas');
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, pokemon.length]);

  useEffect(() => {
    loadMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { pokemon, loading, error, loadMore, hasMore };
};
