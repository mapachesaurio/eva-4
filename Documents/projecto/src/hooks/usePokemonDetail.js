import { useState, useEffect } from 'react';
import { getCreatureDetail } from '../api/pokemonApi';

/**
 * Hook personalizado para obtener el detalle de una criatura ARK por ID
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
        const data = await getCreatureDetail(id);
        if (!data) {
          setError('Criatura no encontrada');
        }
        setPokemon(data);
      } catch (err) {
        setError(err.message || 'Error al cargar detalle');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  return { pokemon, loading, error };
};
