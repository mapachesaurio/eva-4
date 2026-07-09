import { useState, useEffect } from 'react';
import { getPokemonDetail } from '../api/pokemonApi';

/**
 * Hook personalizado para obtener el detalle de un Pokémon por ID
 * @param {number} id - ID del Pokémon a consultar
 */
export const usePokemonDetail = (id) => {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchDetail = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getPokemonDetail(id);
        setPokemon(data);
      } catch (err) {
        setError(err.message || 'Error al cargar detalle del Pokémon');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  return { pokemon, loading, error };
};
