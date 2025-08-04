import React from 'react';
import './ComponentEditor.css';

const ComponentEditor = ({ component, updateComponent, removeComponent }) => {
  const handleChange = (property, value) => {
    updateComponent(component.id, { [property]: value });
  };

  const handleStyleChange = (property, value) => {
    const updatedStyle = { 
      ...component.style, 
      [property]: value 
    };
    updateComponent(component.id, { style: updatedStyle });
  };

  const renderTextEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Content</div>
        <div className="editor-field">
          <label>Text Content</label>
          <textarea
            value={component.content || ''}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Enter your text here"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Appearance</div>
        <div className="editor-field">
          <label>Font Size</label>
          <input
            type="text"
            value={component.style?.fontSize || '16px'}
            onChange={(e) => handleStyleChange('fontSize', e.target.value)}
            placeholder="e.g., 16px, 1.2rem"
          />
        </div>
        <div className="editor-field">
          <label>Text Color</label>
          <input
            type="color"
            value={component.style?.color || '#212121'}
            onChange={(e) => handleStyleChange('color', e.target.value)}
          />
        </div>
      </div>
    </>
  );

  const renderImageEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Image Source</div>
        <div className="editor-field">
          <label>Image URL</label>
          <input
            type="text"
            value={component.src || ''}
            onChange={(e) => handleChange('src', e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>
        <div className="editor-field">
          <label>Alt Text</label>
          <input
            type="text"
            value={component.alt || ''}
            onChange={(e) => handleChange('alt', e.target.value)}
            placeholder="Image description"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Dimensions</div>
        <div className="editor-field">
          <label>Width</label>
          <input
            type="text"
            value={component.style?.width || '150px'}
            onChange={(e) => handleStyleChange('width', e.target.value)}
            placeholder="e.g., 150px, 100%"
          />
        </div>
        <div className="editor-field">
          <label>Height</label>
          <input
            type="text"
            value={component.style?.height || '150px'}
            onChange={(e) => handleStyleChange('height', e.target.value)}
            placeholder="e.g., 150px, auto"
          />
        </div>
      </div>
    </>
  );

  const renderButtonEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Content</div>
        <div className="editor-field">
          <label>Button Text</label>
          <input
            type="text"
            value={component.content || ''}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Button text"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Appearance</div>
        <div className="editor-field">
          <label>Background Color</label>
          <input
            type="color"
            value={component.style?.backgroundColor || '#3f51b5'}
            onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Text Color</label>
          <input
            type="color"
            value={component.style?.color || '#FFFFFF'}
            onChange={(e) => handleStyleChange('color', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Padding</label>
          <input
            type="text"
            value={component.style?.padding || '10px 15px'}
            onChange={(e) => handleStyleChange('padding', e.target.value)}
            placeholder="e.g., 10px 15px"
          />
        </div>
        <div className="editor-field">
          <label>Border Radius</label>
          <input
            type="text"
            value={component.style?.borderRadius || '4px'}
            onChange={(e) => handleStyleChange('borderRadius', e.target.value)}
            placeholder="e.g., 4px, 50%"
          />
        </div>
      </div>
    </>
  );

  const renderProductCardEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Product Details</div>
        <div className="editor-field">
          <label>Product Title</label>
          <input
            type="text"
            value={component.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Product name"
          />
        </div>
        <div className="editor-field">
          <label>Price</label>
          <input
            type="text"
            value={component.price || ''}
            onChange={(e) => handleChange('price', e.target.value)}
            placeholder="e.g., $19.99"
          />
        </div>
        <div className="editor-field">
          <label>Image URL</label>
          <input
            type="text"
            value={component.image || ''}
            onChange={(e) => handleChange('image', e.target.value)}
            placeholder="https://example.com/product.jpg"
          />
        </div>
        <div className="editor-field">
          <label>Description</label>
          <textarea
            value={component.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Product description"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Card Style</div>
        <div className="editor-field">
          <label>Width</label>
          <input
            type="text"
            value={component.style?.width || '200px'}
            onChange={(e) => handleStyleChange('width', e.target.value)}
            placeholder="e.g., 200px, 100%"
          />
        </div>
        <div className="editor-field">
          <label>Border Radius</label>
          <input
            type="text"
            value={component.style?.borderRadius || '8px'}
            onChange={(e) => handleStyleChange('borderRadius', e.target.value)}
            placeholder="e.g., 8px"
          />
        </div>
      </div>
    </>
  );

  const renderEditorFields = () => {
    switch (component.type) {
      case 'text':
        return renderTextEditor();
      case 'image':
        return renderImageEditor();
      case 'button':
        return renderButtonEditor();
      case 'product-card':
        return renderProductCardEditor();
      default:
        return <p>No editor available for this component type.</p>;
    }
  };

  return (
    <div className="component-editor">
      <h3>Edit {component.type}</h3>
      <div className="editor-fields">
        {renderEditorFields()}
      </div>
      <button 
        className="delete-button"
        onClick={() => removeComponent(component.id)}
      >
        Delete Component
      </button>
    </div>
  );
};

export default ComponentEditor;