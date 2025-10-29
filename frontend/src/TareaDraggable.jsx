import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function TareaDraggable({ tarea, eliminarTarea }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tarea });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 1000 : 'auto',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`tarea-card ${isDragging ? 'tarea-dragging' : ''}`}
    >
      <div {...attributes} {...listeners} className="tarea-content">
        <p>{tarea}</p>
      </div>
      <div className="botones-tarea">
        <div className="botones-mover">
          {/* Los botones de movimiento se mantienen para compatibilidad */}
        </div>
        <button 
          onMouseDown={(e) => {
            e.stopPropagation();
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            eliminarTarea(tarea);
          }}
          className="btn-eliminar-tarea"
          title="Eliminar tarea"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TareaDraggable;
