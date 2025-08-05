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
      case 'hero-banner':
        content = '🏞️';
        break;
      case 'category-tile':
        content = '📂';
        break;
      case 'featured-products':
        content = '⭐';
        break;
      case 'testimonial':
        content = '💬';
        break;
      case 'promotion-banner':
        content = '🏷️';
        break;
      case 'newsletter-signup':
        content = '📧';
        break;
      case 'social-proof':
        content = '👥';
        break;
      case 'product-grid':
        content = '📦';
        break;
      case 'video-embed':
        content = '🎬';
        break;
      case 'countdown-timer':
        content = '⏱️';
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

  const renderComponentItem = (type, icon, label) => (
    <div 
      className={`component-item ${draggingComponent === type ? 'dragging' : ''}`}
      draggable
      onDragStart={(e) => handleDragStart(e, type)}
      onDragEnd={handleDragEnd}
    >
      <div className="component-icon">{icon}</div>
      <div className="component-label">{label}</div>
    </div>
  );

  return (
    <div className="component-sidebar">
      <h3>Components</h3>
      
      <div className="component-category">
        <div className="component-category-title">Basic Content</div>
        <div className="component-items-container">
          {renderComponentItem('text', 'T', 'Text')}
          {renderComponentItem('image', '🖼️', 'Image')}
          {renderComponentItem('button', '🔘', 'Button')}
        </div>
      </div>
      
      <div className="component-category">
        <div className="component-category-title">Hero Sections</div>
        <div className="component-items-container">
          {renderComponentItem('hero-banner', '🏞️', 'Hero Banner')}
          {renderComponentItem('promotion-banner', '🏷️', 'Promo Banner')}
          {renderComponentItem('video-embed', '🎬', 'Video')}
        </div>
      </div>
      
      <div className="component-category">
        <div className="component-category-title">Product Display</div>
        <div className="component-items-container">
          {renderComponentItem('product-card', '🛍️', 'Product Card')}
          {renderComponentItem('featured-products', '⭐', 'Featured Products')}
          {renderComponentItem('product-grid', '📦', 'Product Grid')}
          {renderComponentItem('category-tile', '📂', 'Category Tile')}
        </div>
      </div>
      
      <div className="component-category">
        <div className="component-category-title">Conversion</div>
        <div className="component-items-container">
          {renderComponentItem('newsletter-signup', '📧', 'Newsletter')}
          {renderComponentItem('countdown-timer', '⏱️', 'Countdown')}
          {renderComponentItem('testimonial', '💬', 'Testimonial')}
          {renderComponentItem('social-proof', '👥', 'Social Proof')}
        </div>
      </div>
    </div>
  );
};

export default ComponentSidebar;