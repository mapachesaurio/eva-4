import { useState, useEffect, useCallback } from 'react';
import { getPokemonList, getPokemonDetail } from '../api/pokemonApi';

/**
 * Hook personalizado para obtener la lista paginada de Pokémon
 * Maneja los estados de loading, error y datos
 */
export const usePokemonList = () => {
  const [pokemon, setPokemon] = useState([]);      // Lista acumulada de Pokémon con detalles
  const [loading, setLoading] = useState(false);    // Estado de carga
  const [error, setError] = useState(null);         // Estado de error
  const [hasMore, setHasMore] = useState(true);     // Indica si hay más Pokémon por cargar

  /**
   * Carga la siguiente página de Pokémon (20 por vez)
   */
  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    try {
      // Obtiene la lista de nombres/URLs desde la API
      const offset = pokemon.length;
      const data = await getPokemonList(offset, 20);

      // Para cada Pokémon en la página actual, obtiene su detalle
      const detailPromises = data.results.map((p) => getPokemonDetail(p.name));
      const details = await Promise.all(detailPromises);

      // Acumula los nuevos Pokémon a los ya existentes
      setPokemon((prev) => [...prev, ...details]);
      setHasMore(!!data.next);
    } catch (err) {
      setError(err.message || 'Error al cargar Pokémon');
    } finally {
      setLoading(false);
    }
  }, [loading, hasMore, pokemon.length]);

  // Carga inicial al montar el hook
  useEffect(() => {
    loadMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { pokemon, loading, error, loadMore, hasMore };
};
