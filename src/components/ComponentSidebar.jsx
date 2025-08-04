import React, { useState } from 'react';
import './ComponentSidebar.css';

const ComponentSidebar = () => {
  const [draggingComponent, setDraggingComponent] = useState(null);

  const handleDragStart = (e, componentType) => {
    e.dataTransfer.setData('componentType', componentType);
    e.dataTransfer.effectAllowed = 'copy';
    setDraggingComponent(componentType);
    
    // Create a custom drag image
    const dragImage = document.createElement('div');
    dragImage.className = 'sidebar-drag-image';
    
    let content = '';
    switch (componentType) {
      case 'text':
        content = 'T';
        break;
      case 'image':
        content = '🖼️';
        break;
      case 'button':
        content = '🔘';
        break;
      case 'product-card':
        content = '🛍️';
        break;
      default:
        content = '+';
    }
    
    dragImage.innerHTML = content;
    document.body.appendChild(dragImage);
    
    // Use the custom drag image
    e.dataTransfer.setDragImage(dragImage, 25, 25);
    
    // Clean up after a short delay
    setTimeout(() => {
      document.body.removeChild(dragImage);
    }, 0);
  };

  const handleDragEnd = () => {
    setDraggingComponent(null);
  };

  return (
    <div className="component-sidebar">
      <h3>Components</h3>
      
      <div className="component-category">
        <div className="component-category-title">Content</div>
        <div className="component-items-container">
          <div 
            className={`component-item ${draggingComponent === 'text' ? 'dragging' : ''}`}
            draggable
            onDragStart={(e) => handleDragStart(e, 'text')}
            onDragEnd={handleDragEnd}
          >
            <div className="component-icon">T</div>
            <div className="component-label">Text</div>
          </div>
          
          <div 
            className={`component-item ${draggingComponent === 'image' ? 'dragging' : ''}`}
            draggable
            onDragStart={(e) => handleDragStart(e, 'image')}
            onDragEnd={handleDragEnd}
          >
            <div className="component-icon">🖼️</div>
            <div className="component-label">Image</div>
          </div>
        </div>
      </div>
      
      <div className="component-category">
        <div className="component-category-title">Interactive</div>
        <div className="component-items-container">
          <div 
            className={`component-item ${draggingComponent === 'button' ? 'dragging' : ''}`}
            draggable
            onDragStart={(e) => handleDragStart(e, 'button')}
            onDragEnd={handleDragEnd}
          >
            <div className="component-icon">🔘</div>
            <div className="component-label">Button</div>
          </div>
        </div>
      </div>
      
      <div className="component-category">
        <div className="component-category-title">Commerce</div>
        <div className="component-items-container">
          <div 
            className={`component-item ${draggingComponent === 'product-card' ? 'dragging' : ''}`}
            draggable
            onDragStart={(e) => handleDragStart(e, 'product-card')}
            onDragEnd={handleDragEnd}
          >
            <div className="component-icon">🛍️</div>
            <div className="component-label">Product Card</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComponentSidebar;