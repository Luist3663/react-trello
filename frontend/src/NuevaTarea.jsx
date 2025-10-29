import { useState } from 'react';

function NuevaTarea({ setTareas }) {
  const [texto, setTexto] = useState('');

  const agregar = () => {
    if (texto.trim() !== '') {
      setTareas((prev) => ({ ...prev, pendiente: [...prev.pendiente, texto] }));
      setTexto('');
    }
  };

  return (
    <div className="nueva-tarea-container">
      <input
        type="text"
        placeholder="Nueva tarea..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && agregar()}
        className="input-nueva-tarea"
      />
      <button onClick={agregar} className="btn-agregar-tarea">
        Agregar
      </button>
    </div>
  );
}

export default NuevaTarea;
