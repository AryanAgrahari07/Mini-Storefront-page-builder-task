import React, { useState, useRef, useEffect } from 'react';
import ComponentSidebar from './ComponentSidebar';
import Canvas from './Canvas';
import './PageBuilder.css';

const PageBuilder = () => {
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const nextIdRef = useRef(1);

  // Load saved layout on initial render
  useEffect(() => {
    const savedLayout = localStorage.getItem('pageLayout');
    if (savedLayout) {
      try {
        const parsedLayout = JSON.parse(savedLayout);
        setComponents(parsedLayout);
        // Update nextIdRef to be greater than the highest id in the loaded components
        const maxId = Math.max(...parsedLayout.map(comp => comp.id), 0);
        nextIdRef.current = maxId + 1;
      } catch (error) {
        console.error('Error loading layout:', error);
      }
    }
  }, []);

  // Update selectedComponent when components change
  useEffect(() => {
    if (selectedComponent) {
      const updatedSelectedComponent = components.find(comp => comp.id === selectedComponent.id);
      if (updatedSelectedComponent) {
        setSelectedComponent(updatedSelectedComponent);
      }
    }
  }, [components, selectedComponent]);

  // Handle dropping a new component onto the canvas
  const handleDrop = (componentType, x, y) => {
    const newComponent = createComponent(componentType, x, y);
    setComponents([...components, newComponent]);
  };

  // Create a new component with default properties based on type
  const createComponent = (type, x, y) => {
    const id = nextIdRef.current++;
    
    const baseComponent = {
      id,
      type,
      position: { x, y },
    };

    switch (type) {
      case 'text':
        return {
          ...baseComponent,
          content: 'Edit this text',
          style: { fontSize: '16px', color: '#212121' }
        };
      case 'image':
        return {
          ...baseComponent,
          src: 'https://via.placeholder.com/150',
          alt: 'Placeholder image',
          style: { width: '150px', height: '150px' }
        };
      case 'button':
        return {
          ...baseComponent,
          content: 'Click Me',
          style: { backgroundColor: '#3f51b5', color: 'white', padding: '10px 15px', borderRadius: '4px', border: 'none' }
        };
      case 'product-card':
        return {
          ...baseComponent,
          title: 'Product Name',
          price: '$19.99',
          image: 'https://via.placeholder.com/150',
          description: 'Product description goes here',
          style: { width: '200px', border: '1px solid #e0e0e0', borderRadius: '8px', padding: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }
        };
      case 'hero-banner':
        return {
          ...baseComponent,
          title: 'Welcome to Our Store',
          subtitle: 'Discover amazing products at great prices',
          backgroundImage: 'https://via.placeholder.com/1200x400',
          titleColor: '#ffffff',
          subtitleColor: '#ffffff',
          buttonText: 'Shop Now',
          buttonColor: '#f50057',
          buttonTextColor: '#ffffff',
          alt: 'Hero Banner',
          overlay: true,
          textShadow: true,
          showBadge: false,
          badgeText: 'New Collection',
          badgeColor: '#f50057',
          titleSize: '32px',
          subtitleSize: '18px',
          horizontalAlignment: 'center',
          verticalAlignment: 'center',
          textAlignment: 'center',
          style: { 
            width: '100%', 
            height: '300px', 
            position: 'relative', 
            overflow: 'hidden',
            borderRadius: '8px'
          }
        };
      case 'category-tile':
        return {
          ...baseComponent,
          title: 'Category Name',
          image: 'https://via.placeholder.com/200x100',
          style: { 
            width: '150px', 
            border: '1px solid #e0e0e0', 
            borderRadius: '8px', 
            overflow: 'hidden',
            backgroundColor: '#ffffff'
          }
        };
      case 'featured-products':
        return {
          ...baseComponent,
          title: 'Featured Products',
          products: [
            { name: 'Product 1', price: '$19.99', image: 'https://via.placeholder.com/150' },
            { name: 'Product 2', price: '$24.99', image: 'https://via.placeholder.com/150' },
            { name: 'Product 3', price: '$29.99', image: 'https://via.placeholder.com/150' }
          ],
          style: { 
            width: '500px', 
            padding: '15px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }
        };
      case 'testimonial':
        return {
          ...baseComponent,
          quote: "This product changed my life! I couldn't be happier with my purchase.",
          author: "Jane Doe",
          position: "Verified Buyer",
          rating: 5,
          showAvatar: false,
          avatarUrl: 'https://via.placeholder.com/60',
          style: { 
            width: '300px', 
            padding: '20px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0',
            textAlign: 'center'
          }
        };
      case 'promotion-banner':
        return {
          ...baseComponent,
          title: 'Special Offer!',
          description: 'Use code SAVE20 for 20% off your first order',
          backgroundColor: '#f5f7fa',
          titleColor: '#212121',
          textColor: '#757575',
          buttonText: 'Shop Now',
          buttonColor: '#f50057',
          buttonTextColor: '#ffffff',
          style: { 
            width: '100%', 
            padding: '15px',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }
        };
      case 'newsletter-signup':
        return {
          ...baseComponent,
          title: 'Subscribe to our Newsletter',
          description: 'Stay updated with our latest offers and products',
          placeholder: 'Enter your email',
          buttonText: 'Subscribe',
          buttonColor: '#3f51b5',
          backgroundColor: '#f5f7fa',
          style: { 
            width: '400px', 
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }
        };
      case 'social-proof':
        return {
          ...baseComponent,
          title: 'Trusted by',
          logos: [
            { name: 'Partner 1', url: 'https://via.placeholder.com/80' },
            { name: 'Partner 2', url: 'https://via.placeholder.com/80' },
            { name: 'Partner 3', url: 'https://via.placeholder.com/80' },
            { name: 'Partner 4', url: 'https://via.placeholder.com/80' }
          ],
          style: { 
            width: '400px', 
            padding: '20px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }
        };
      case 'product-grid':
        return {
          ...baseComponent,
          title: 'Our Products',
          columns: 3,
          products: [
            { name: 'Product 1', price: '$19.99', image: 'https://via.placeholder.com/150', description: 'Short description' },
            { name: 'Product 2', price: '$24.99', image: 'https://via.placeholder.com/150', description: 'Short description' },
            { name: 'Product 3', price: '$29.99', image: 'https://via.placeholder.com/150', description: 'Short description' },
            { name: 'Product 4', price: '$34.99', image: 'https://via.placeholder.com/150', description: 'Short description' },
            { name: 'Product 5', price: '$39.99', image: 'https://via.placeholder.com/150', description: 'Short description' },
            { name: 'Product 6', price: '$44.99', image: 'https://via.placeholder.com/150', description: 'Short description' }
          ],
          style: { 
            width: '600px', 
            padding: '20px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }
        };
      case 'video-embed':
        return {
          ...baseComponent,
          title: 'Product Demo',
          videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Example YouTube URL
          caption: 'Watch our product in action',
          style: { 
            width: '400px', 
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid #e0e0e0'
          }
        };
      case 'countdown-timer':
        return {
          ...baseComponent,
          title: 'Sale Ends In:',
          endDate: new Date(Date.now() + 86400000 * 3).toISOString(), // 3 days from now
          backgroundColor: '#3f51b5',
          textColor: '#ffffff',
          style: { 
            width: '300px', 
            padding: '15px',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            border: '1px solid #e0e0e0'
          }
        };
      default:
        return baseComponent;
    }
  };

  // Update a component's properties
  const updateComponent = (id, updates) => {
    const updatedComponents = components.map(comp => 
      comp.id === id ? { ...comp, ...updates } : comp
    );
    setComponents(updatedComponents);
  };

  // Remove a component
  const removeComponent = (id) => {
    setComponents(components.filter(comp => comp.id !== id));
    if (selectedComponent && selectedComponent.id === id) {
      setSelectedComponent(null);
    }
  };

  // Clear all components from the canvas
  const clearCanvas = () => {
    setComponents([]);
    setSelectedComponent(null);
    setShowConfirmClear(false);
  };

  // Show confirmation dialog before clearing
  const handleClearCanvasClick = () => {
    setShowConfirmClear(true);
  };

  // Cancel clear operation
  const handleCancelClear = () => {
    setShowConfirmClear(false);
  };

  // Save layout to JSON
  const saveLayout = () => {
    const layoutJSON = JSON.stringify(components);
    localStorage.setItem('pageLayout', layoutJSON);
    alert('Layout saved successfully!');
  };

  // Load layout from JSON
  const loadLayout = () => {
    const savedLayout = localStorage.getItem('pageLayout');
    if (savedLayout) {
      try {
        const parsedLayout = JSON.parse(savedLayout);
        setComponents(parsedLayout);
        // Update nextIdRef to be greater than the highest id in the loaded components
        const maxId = Math.max(...parsedLayout.map(comp => comp.id), 0);
        nextIdRef.current = maxId + 1;
        alert('Layout loaded successfully!');
      } catch (error) {
        alert('Error loading layout: ' + error.message);
      }
    } else {
      alert('No saved layout found.');
    }
  };

  // Export layout as JSON file
  const exportLayout = () => {
    const layoutJSON = JSON.stringify(components, null, 2);
    const blob = new Blob([layoutJSON], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'storefront-layout.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Import layout from JSON file
  const importLayout = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsedLayout = JSON.parse(e.target.result);
          setComponents(parsedLayout);
          const maxId = Math.max(...parsedLayout.map(comp => comp.id), 0);
          nextIdRef.current = maxId + 1;
          alert('Layout imported successfully!');
        } catch (error) {
          alert('Error importing layout: ' + error.message);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="page-builder">
      <div className="page-builder-header">
        <button className="save-btn" onClick={saveLayout}>
          Save Layout
        </button>
        <button className="load-btn" onClick={loadLayout}>
          Load Layout
        </button>
        <button className="export-btn" onClick={exportLayout}>
          Export JSON
        </button>
        <label className="import-button">
          Import JSON
          <input 
            type="file" 
            accept=".json" 
            onChange={importLayout} 
            style={{ display: 'none' }} 
          />
        </label>
        <button className="clear-btn" onClick={handleClearCanvasClick}>
          Clear Canvas
        </button>
      </div>
      <div className="page-builder-content">
        <ComponentSidebar />
        <Canvas 
          components={components}
          selectedComponent={selectedComponent}
          setSelectedComponent={setSelectedComponent}
          updateComponent={updateComponent}
          removeComponent={removeComponent}
          handleDrop={handleDrop}
        />
      </div>

      {/* Confirmation Dialog */}
      {showConfirmClear && (
        <div className="confirm-dialog-overlay">
          <div className="confirm-dialog">
            <h3>Clear Canvas</h3>
            <p>Are you sure you want to remove all components from the canvas? This action cannot be undone.</p>
            <div className="confirm-dialog-buttons">
              <button className="cancel-btn" onClick={handleCancelClear}>Cancel</button>
              <button className="confirm-btn" onClick={clearCanvas}>Clear</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PageBuilder;