import { useState } from 'react';
import Tarea from './Tarea.jsx';

function GestorTareas() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState('');

  const agregarTarea = () => {
    if (nuevaTarea.trim() !== '') {
      const tarea = {
        id: Date.now(),
        texto: nuevaTarea,
        completada: false
      };
      setTareas([...tareas, tarea]);
      setNuevaTarea('');
    }
  };

  const toggleCompletada = (id) => {
    setTareas(tareas.map(tarea => 
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ));
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  };

  return (
    <div className="gestor-tareas">
      <h2>Gestor de Tareas 📋</h2>
      
      <div className="formulario">
        <input
          type="text"
          placeholder="Escribe una tarea"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && agregarTarea()}
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>

      {tareas.length === 0 ? (
        <p className="sin-tareas">No tienes tareas pendientes</p>
      ) : (
        <ul className="lista-tareas">
          {tareas.map((tarea) => (
            <Tarea
              key={tarea.id}
              texto={tarea.texto}
              completada={tarea.completada}
              eliminarTarea={() => eliminarTarea(tarea.id)}
              toggleCompletada={() => toggleCompletada(tarea.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default GestorTareas;
