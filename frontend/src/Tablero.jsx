import { useState } from 'react';
import { DndContext, DragOverlay, closestCenter } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Columna from './Columna.jsx';
import NuevaTarea from './NuevaTarea.jsx';

function Tablero() {
  const [tareas, setTareas] = useState({
    pendiente: ['Diseñar logo', 'Configurar entorno React'],
    progreso: ['Crear componentes base'],
    completada: ['Inicializar repositorio']
  });

  const [activeId, setActiveId] = useState(null);

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Encontrar en qué columna está la tarea activa
    let activeColumn = null;
    let activeIndex = -1;
    
    for (const [columnId, columnTareas] of Object.entries(tareas)) {
      const index = columnTareas.findIndex(tarea => tarea === activeId);
      if (index !== -1) {
        activeColumn = columnId;
        activeIndex = index;
        break;
      }
    }

    if (activeColumn === null) return;

    // Si se está moviendo a otra columna
    if (overId !== activeColumn) {
      const newTareas = { ...tareas };
      const activeTarea = newTareas[activeColumn][activeIndex];
      
      // Remover de la columna original
      newTareas[activeColumn] = newTareas[activeColumn].filter(tarea => tarea !== activeTarea);
      
      // Agregar a la nueva columna
      newTareas[overId] = [...newTareas[overId], activeTarea];
      
      setTareas(newTareas);
    }
  };

  return (
    <div className="tablero">
      <h2>Tablero de Tareas 📋</h2>
      <p className="instrucciones-drag">
        💡 Arrastra las tareas entre columnas para cambiar su estado
      </p>
      
      <NuevaTarea setTareas={setTareas} />
      
      <DndContext
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="columnas-container">
          <Columna 
            titulo="Pendiente" 
            tareas={tareas.pendiente} 
            setTareas={setTareas} 
            estado="pendiente" 
          />
          <Columna 
            titulo="En progreso" 
            tareas={tareas.progreso} 
            setTareas={setTareas} 
            estado="progreso" 
          />
          <Columna 
            titulo="Completada" 
            tareas={tareas.completada} 
            setTareas={setTareas} 
            estado="completada" 
          />
        </div>
        
        <DragOverlay>
          {activeId ? (
            <div className="tarea-dragging">
              {activeId}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

export default Tablero;
