import PropTypes from 'prop-types';

/**
 * Componente Spinner que muestra una animación de carga
 * @param {string} mensaje - Texto opcional a mostrar junto al spinner
 */
const Spinner = ({ mensaje = 'Cargando...' }) => {
  return (
    <div className="spinner-container">
      <div className="spinner"></div>
      <p>{mensaje}</p>
    </div>
  );
};

Spinner.propTypes = {
  mensaje: PropTypes.string,
};

export default Spinner;
