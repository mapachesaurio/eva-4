import PropTypes from 'prop-types';

/**
 * Componente reutilizable para mostrar errores de forma amigable
 * @param {string} mensaje - Mensaje de error a mostrar
 * @param {Function} onReintentar - Callback para reintentar la operación
 */
const ErrorMessage = ({ mensaje = 'Ocurrió un error', onReintentar }) => {
  return (
    <div className="error-container">
      <span className="error-icon">⚠️</span>
      <p className="error-message">{mensaje}</p>
      {onReintentar && (
        <button className="btn btn-retry" onClick={onReintentar}>
          Reintentar
        </button>
      )}
    </div>
  );
};

ErrorMessage.propTypes = {
  mensaje: PropTypes.string,
  onReintentar: PropTypes.func,
};

export default ErrorMessage;
