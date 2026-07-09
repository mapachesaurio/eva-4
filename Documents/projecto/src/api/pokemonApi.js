import axios from 'axios';

// Instancia de axios con la URL base de la API de Pokémon
const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  timeout: 10000,
});

/**
 * Obtiene un listado paginado de Pokémon
 * @param {number} offset - Número de registros a saltar
 * @param {number} limit - Cantidad de Pokémon por página
 * @returns {Promise<{results: Array, next: string|null, previous: string|null}>}
 */
export const getPokemonList = async (offset = 0, limit = 20) => {
  const response = await api.get('/pokemon', { params: { offset, limit } });
  return response.data;
};

/**
 * Obtiene el detalle completo de un Pokémon por ID o nombre
 * @param {number|string} id - ID o nombre del Pokémon
 * @returns {Promise<Object>}
 */
export const getPokemonDetail = async (id) => {
  const response = await api.get(`/pokemon/${id}`);
  return response.data;
};

export default api;
