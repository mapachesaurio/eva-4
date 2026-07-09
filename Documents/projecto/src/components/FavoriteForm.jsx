import { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Formulario para editar la nota personal de un Pokémon favorito
 * @param {number} id - ID del Pokémon
 * @param {string} noteActual - Nota actual
 * @param {Function} onSave - Callback al guardar la nota
 */
const FavoriteForm = ({ id, noteActual, onSave }) => {
  const [note, setNote] = useState(noteActual || '');
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    // Simula una breve operación asíncrona para mejor UX
    setTimeout(() => {
      onSave(id, note);
      setSaving(false);
    }, 200);
  };

  return (
    <div className="favorite-form">
      <textarea
        className="note-input"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Escribe una nota personal sobre este Pokémon..."
        rows={3}
      />
      <button
        className="btn btn-primary"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? 'Guardando...' : 'Guardar nota'}
      </button>
    </div>
  );
};

FavoriteForm.propTypes = {
  id: PropTypes.number.isRequired,
  noteActual: PropTypes.string,
  onSave: PropTypes.func.isRequired,
};

export default FavoriteForm;
