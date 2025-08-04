import React from 'react';

const ComponentRenderer = ({ component }) => {
  switch (component.type) {
    case 'text':
      return (
        <div style={component.style}>
          {component.content}
        </div>
      );
    
    case 'image':
      return (
        <img 
          src={component.src} 
          alt={component.alt || 'Image'} 
          style={component.style}
        />
      );
    
    case 'button':
      return (
        <button 
          style={{
            ...component.style,
            cursor: 'pointer',
            fontFamily: 'inherit',
            border: 'none',
            outline: 'none',
            fontSize: component.style?.fontSize || '14px',
            fontWeight: '500',
            transition: 'all 0.2s ease'
          }}
        >
          {component.content}
        </button>
      );
    
    case 'product-card':
      return (
        <div style={component.style} className="product-card">
          <img 
            src={component.image} 
            alt={component.title} 
            style={{ width: '100%', maxHeight: '150px', objectFit: 'cover' }}
          />
          <h3>{component.title}</h3>
          <p className="price">{component.price}</p>
          <p>{component.description}</p>
        </div>
      );
    
    default:
      return <div>Unknown component type</div>;
  }
};

export default ComponentRenderer;