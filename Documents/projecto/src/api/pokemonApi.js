import creatures from '../data/creatures.json';

/**
 * Obtiene un listado paginado de criaturas ARK
 * @param {number} offset - Número de registros a saltar
 * @param {number} limit - Cantidad de criaturas por página
 * @returns {Promise<{results: Array, hasMore: boolean}>}
 */
export const getCreatureList = async (offset = 0, limit = 20) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const results = creatures.slice(offset, offset + limit);
  return {
    results,
    hasMore: offset + limit < creatures.length,
  };
};

/**
 * Obtiene el detalle completo de una criatura ARK por ID
 * @param {number} id - ID de la criatura
 * * @returns {Promise<Object|null>}
 */
export const getCreatureDetail = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return creatures.find((c) => c.id === Number(id)) || null;
};

export const getPokemonList = getCreatureList;
export const getPokemonDetail = getCreatureDetail;
