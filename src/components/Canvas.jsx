import React, { useState } from 'react';
import './Canvas.css';
import ComponentRenderer from './ComponentRenderer';
import ComponentEditor from './ComponentEditor';

const Canvas = ({ 
  components, 
  selectedComponent, 
  setSelectedComponent, 
  updateComponent, 
  removeComponent,
  handleDrop 
}) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [draggedComponentId, setDraggedComponentId] = useState(null);
  const [dragPreviewPosition, setDragPreviewPosition] = useState({ x: 0, y: 0 });
  
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDraggingOver(true);
    
    // Update preview position during drag
    if (draggedComponentId) {
      const canvasRect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - canvasRect.left;
      const y = e.clientY - canvasRect.top;
      setDragPreviewPosition({ x, y });
    }
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleCanvasDrop = (e) => {
    e.preventDefault();
    setIsDraggingOver(false);
    setDraggedComponentId(null);
    
    const componentType = e.dataTransfer.getData('componentType');
    const componentId = e.dataTransfer.getData('componentId');
    
    // Get position relative to the canvas
    const canvasRect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - canvasRect.left;
    const y = e.clientY - canvasRect.top;
    
    // If dropping a new component from the sidebar
    if (componentType && !componentId) {
      handleDrop(componentType, x, y);
    }
    // If moving an existing component
    else if (componentId) {
      const component = components.find(comp => comp.id === parseInt(componentId));
      if (component) {
        updateComponent(component.id, { position: { x, y } });
      }
    }
  };

  const handleComponentClick = (component, e) => {
    e.stopPropagation();
    setSelectedComponent(component);
  };

  const handleCanvasClick = () => {
    setSelectedComponent(null);
  };

  const handleComponentDragStart = (e, component) => {
    e.dataTransfer.setData('componentId', component.id.toString());
    e.dataTransfer.effectAllowed = 'move';
    setDraggedComponentId(component.id);
    
    // Set initial drag preview position
    const canvasRect = e.currentTarget.closest('.canvas').getBoundingClientRect();
    const x = e.clientX - canvasRect.left;
    const y = e.clientY - canvasRect.top;
    setDragPreviewPosition({ x, y });
    
    // Create a custom ghost image that's invisible
    const ghost = document.createElement('div');
    ghost.style.width = '1px';
    ghost.style.height = '1px';
    ghost.style.position = 'absolute';
    ghost.style.top = '-100px';
    document.body.appendChild(ghost);
    e.dataTransfer.setDragImage(ghost, 0, 0);
    setTimeout(() => {
      document.body.removeChild(ghost);
    }, 0);
  };

  const handleComponentDragEnd = () => {
    setDraggedComponentId(null);
  };

  // Find the dragged component for preview
  const draggedComponent = components.find(comp => comp.id === draggedComponentId);

  return (
    <div className="canvas-container">
      <div 
        className={`canvas ${isDraggingOver ? 'dragging-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleCanvasDrop}
        onClick={handleCanvasClick}
      >
        {/* Render all components */}
        {components.map(component => (
          <div
            key={component.id}
            className={`canvas-component ${selectedComponent && selectedComponent.id === component.id ? 'selected' : ''} ${draggedComponentId === component.id ? 'dragging' : ''}`}
            style={{
              position: 'absolute',
              left: `${component.position.x}px`,
              top: `${component.position.y}px`,
              cursor: 'move',
              opacity: draggedComponentId === component.id ? 0.4 : 1
            }}
            onClick={(e) => handleComponentClick(component, e)}
            draggable
            onDragStart={(e) => handleComponentDragStart(e, component)}
            onDragEnd={handleComponentDragEnd}
          >
            <ComponentRenderer 
              component={component}
            />
          </div>
        ))}

        {/* Render drag preview */}
        {draggedComponentId && draggedComponent && (
          <div 
            className="drag-preview"
            style={{
              position: 'absolute',
              left: `${dragPreviewPosition.x}px`,
              top: `${dragPreviewPosition.y}px`,
              pointerEvents: 'none',
              zIndex: 1000
            }}
          >
            <ComponentRenderer 
              component={{
                ...draggedComponent,
                position: dragPreviewPosition
              }}
            />
          </div>
        )}

        {/* Drop zone indicator */}
        {isDraggingOver && !draggedComponentId && (
          <div className="drop-indicator"></div>
        )}
      </div>
      
      {selectedComponent && (
        <ComponentEditor 
          component={selectedComponent}
          updateComponent={updateComponent}
          removeComponent={removeComponent}
        />
      )}
    </div>
  );
};

export default Canvas;