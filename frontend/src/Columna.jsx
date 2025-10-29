import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TareaDraggable from './TareaDraggable.jsx';

function Columna({ titulo, tareas, setTareas, estado }) {
  const { setNodeRef } = useDroppable({
    id: estado,
  });

  const eliminarTarea = (tarea) => {
    setTareas((prev) => {
      const nuevas = { ...prev };
      nuevas[estado] = nuevas[estado].filter((t) => t !== tarea);
      return nuevas;
    });
  };

  return (
    <div className="columna-simple">
      <h2>{titulo}</h2>
      <SortableContext 
        items={tareas} 
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef} className="lista-tareas-columna">
          {tareas.map((tarea) => (
            <TareaDraggable
              key={tarea}
              tarea={tarea}
              eliminarTarea={eliminarTarea}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export default Columna;
