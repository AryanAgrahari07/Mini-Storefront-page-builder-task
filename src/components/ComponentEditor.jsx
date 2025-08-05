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

  const renderHeroBannerEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Content</div>
        <div className="editor-field">
          <label>Title</label>
          <input
            type="text"
            value={component.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Banner title"
          />
        </div>
        <div className="editor-field">
          <label>Title Size</label>
          <input
            type="text"
            value={component.titleSize || '32px'}
            onChange={(e) => handleChange('titleSize', e.target.value)}
            placeholder="e.g., 32px, 2rem"
          />
        </div>
        <div className="editor-field">
          <label>Subtitle</label>
          <textarea
            value={component.subtitle || ''}
            onChange={(e) => handleChange('subtitle', e.target.value)}
            placeholder="Banner subtitle"
          />
        </div>
        <div className="editor-field">
          <label>Subtitle Size</label>
          <input
            type="text"
            value={component.subtitleSize || '18px'}
            onChange={(e) => handleChange('subtitleSize', e.target.value)}
            placeholder="e.g., 18px, 1.2rem"
          />
        </div>
        <div className="editor-field">
          <label>Background Image URL</label>
          <input
            type="text"
            value={component.backgroundImage || ''}
            onChange={(e) => handleChange('backgroundImage', e.target.value)}
            placeholder="https://example.com/background.jpg"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Badge</div>
        <div className="editor-field">
          <label>Show Badge</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={component.showBadge || false}
              onChange={(e) => handleChange('showBadge', e.target.checked)}
              style={{ width: 'auto' }}
            />
            <span>Display badge</span>
          </div>
        </div>
        {component.showBadge && (
          <>
            <div className="editor-field">
              <label>Badge Text</label>
              <input
                type="text"
                value={component.badgeText || ''}
                onChange={(e) => handleChange('badgeText', e.target.value)}
                placeholder="e.g., New Collection"
              />
            </div>
            <div className="editor-field">
              <label>Badge Color</label>
              <input
                type="color"
                value={component.badgeColor || '#f50057'}
                onChange={(e) => handleChange('badgeColor', e.target.value)}
              />
            </div>
          </>
        )}
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Button</div>
        <div className="editor-field">
          <label>Button Text</label>
          <input
            type="text"
            value={component.buttonText || ''}
            onChange={(e) => handleChange('buttonText', e.target.value)}
            placeholder="e.g., Shop Now"
          />
        </div>
        <div className="editor-field">
          <label>Button Color</label>
          <input
            type="color"
            value={component.buttonColor || '#f50057'}
            onChange={(e) => handleChange('buttonColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Button Text Color</label>
          <input
            type="color"
            value={component.buttonTextColor || '#ffffff'}
            onChange={(e) => handleChange('buttonTextColor', e.target.value)}
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Colors & Effects</div>
        <div className="editor-field">
          <label>Title Color</label>
          <input
            type="color"
            value={component.titleColor || '#ffffff'}
            onChange={(e) => handleChange('titleColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Subtitle Color</label>
          <input
            type="color"
            value={component.subtitleColor || '#ffffff'}
            onChange={(e) => handleChange('subtitleColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Dark Overlay</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={component.overlay || false}
              onChange={(e) => handleChange('overlay', e.target.checked)}
              style={{ width: 'auto' }}
            />
            <span>Add dark overlay to image</span>
          </div>
        </div>
        <div className="editor-field">
          <label>Text Shadow</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={component.textShadow || false}
              onChange={(e) => handleChange('textShadow', e.target.checked)}
              style={{ width: 'auto' }}
            />
            <span>Add text shadow for better readability</span>
          </div>
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Layout</div>
        <div className="editor-field">
          <label>Horizontal Alignment</label>
          <select
            value={component.horizontalAlignment || 'center'}
            onChange={(e) => handleChange('horizontalAlignment', e.target.value)}
          >
            <option value="flex-start">Left</option>
            <option value="center">Center</option>
            <option value="flex-end">Right</option>
          </select>
        </div>
        <div className="editor-field">
          <label>Vertical Alignment</label>
          <select
            value={component.verticalAlignment || 'center'}
            onChange={(e) => handleChange('verticalAlignment', e.target.value)}
          >
            <option value="flex-start">Top</option>
            <option value="center">Middle</option>
            <option value="flex-end">Bottom</option>
          </select>
        </div>
        <div className="editor-field">
          <label>Text Alignment</label>
          <select
            value={component.textAlignment || 'center'}
            onChange={(e) => handleChange('textAlignment', e.target.value)}
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </div>
        <div className="editor-field">
          <label>Height</label>
          <input
            type="text"
            value={component.style?.height || '300px'}
            onChange={(e) => handleStyleChange('height', e.target.value)}
            placeholder="e.g., 300px"
          />
        </div>
      </div>
    </>
  );

  const renderCategoryTileEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Category Details</div>
        <div className="editor-field">
          <label>Category Name</label>
          <input
            type="text"
            value={component.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Category name"
          />
        </div>
        <div className="editor-field">
          <label>Image URL</label>
          <input
            type="text"
            value={component.image || ''}
            onChange={(e) => handleChange('image', e.target.value)}
            placeholder="https://example.com/category.jpg"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Appearance</div>
        <div className="editor-field">
          <label>Width</label>
          <input
            type="text"
            value={component.style?.width || '150px'}
            onChange={(e) => handleStyleChange('width', e.target.value)}
            placeholder="e.g., 150px"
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

  const renderFeaturedProductsEditor = () => {
    // Function to update a specific product
    const updateProduct = (index, field, value) => {
      const updatedProducts = [...(component.products || [])];
      if (!updatedProducts[index]) {
        updatedProducts[index] = {};
      }
      updatedProducts[index] = { ...updatedProducts[index], [field]: value };
      handleChange('products', updatedProducts);
    };

    return (
      <>
        <div className="editor-section">
          <div className="editor-section-title">Section Details</div>
          <div className="editor-field">
            <label>Section Title</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="e.g., Featured Products"
            />
          </div>
          <div className="editor-field">
            <label>Number of Products</label>
            <input
              type="number"
              value={component.products?.length || 3}
              onChange={(e) => {
                const count = parseInt(e.target.value);
                const currentProducts = component.products || [];
                let newProducts;
                
                if (count > currentProducts.length) {
                  // Add new empty products
                  newProducts = [
                    ...currentProducts,
                    ...Array(count - currentProducts.length).fill().map((_, i) => ({ 
                      name: `Product ${currentProducts.length + i + 1}`, 
                      price: '$19.99',
                      image: 'https://via.placeholder.com/150'
                    }))
                  ];
                } else {
                  // Remove products
                  newProducts = currentProducts.slice(0, count);
                }
                
                handleChange('products', newProducts);
              }}
              min="1"
              max="10"
            />
          </div>
        </div>
        
        {/* Product Editor */}
        {(component.products || []).map((product, index) => (
          <div key={index} className="editor-section">
            <div className="editor-section-title">Product {index + 1}</div>
            <div className="editor-field">
              <label>Product Name</label>
              <input
                type="text"
                value={product.name || ''}
                onChange={(e) => updateProduct(index, 'name', e.target.value)}
                placeholder={`Product ${index + 1}`}
              />
            </div>
            <div className="editor-field">
              <label>Price</label>
              <input
                type="text"
                value={product.price || ''}
                onChange={(e) => updateProduct(index, 'price', e.target.value)}
                placeholder="e.g., $19.99"
              />
            </div>
            <div className="editor-field">
              <label>Image URL</label>
              <input
                type="text"
                value={product.image || ''}
                onChange={(e) => updateProduct(index, 'image', e.target.value)}
                placeholder="https://example.com/product.jpg"
              />
            </div>
          </div>
        ))}
        
        <div className="editor-section">
          <div className="editor-section-title">Appearance</div>
          <div className="editor-field">
            <label>Width</label>
            <input
              type="text"
              value={component.style?.width || '500px'}
              onChange={(e) => handleStyleChange('width', e.target.value)}
              placeholder="e.g., 500px, 100%"
            />
          </div>
        </div>
      </>
    );
  };

  const renderTestimonialEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Testimonial Content</div>
        <div className="editor-field">
          <label>Quote</label>
          <textarea
            value={component.quote || ''}
            onChange={(e) => handleChange('quote', e.target.value)}
            placeholder="Customer testimonial"
          />
        </div>
        <div className="editor-field">
          <label>Author Name</label>
          <input
            type="text"
            value={component.author || ''}
            onChange={(e) => handleChange('author', e.target.value)}
            placeholder="e.g., Jane Doe"
          />
        </div>
        <div className="editor-field">
          <label>Author Position</label>
          <input
            type="text"
            value={component.position || ''}
            onChange={(e) => handleChange('position', e.target.value)}
            placeholder="e.g., Verified Buyer"
          />
        </div>
        <div className="editor-field">
          <label>Rating (1-5)</label>
          <input
            type="number"
            value={component.rating || 5}
            onChange={(e) => handleChange('rating', parseFloat(e.target.value))}
            min="1"
            max="5"
            step="0.5"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Avatar</div>
        <div className="editor-field">
          <label>Show Avatar</label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={component.showAvatar || false}
              onChange={(e) => handleChange('showAvatar', e.target.checked)}
              style={{ width: 'auto' }}
            />
            <span>Display customer avatar</span>
          </div>
        </div>
        {component.showAvatar && (
          <div className="editor-field">
            <label>Avatar URL</label>
            <input
              type="text"
              value={component.avatarUrl || ''}
              onChange={(e) => handleChange('avatarUrl', e.target.value)}
              placeholder="https://example.com/avatar.jpg"
            />
          </div>
        )}
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Appearance</div>
        <div className="editor-field">
          <label>Width</label>
          <input
            type="text"
            value={component.style?.width || '300px'}
            onChange={(e) => handleStyleChange('width', e.target.value)}
            placeholder="e.g., 300px"
          />
        </div>
      </div>
    </>
  );

  const renderPromotionBannerEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Promotion Content</div>
        <div className="editor-field">
          <label>Title</label>
          <input
            type="text"
            value={component.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Special Offer!"
          />
        </div>
        <div className="editor-field">
          <label>Description</label>
          <textarea
            value={component.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Promotion details"
          />
        </div>
        <div className="editor-field">
          <label>Button Text</label>
          <input
            type="text"
            value={component.buttonText || ''}
            onChange={(e) => handleChange('buttonText', e.target.value)}
            placeholder="e.g., Shop Now"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Colors</div>
        <div className="editor-field">
          <label>Background Color</label>
          <input
            type="color"
            value={component.backgroundColor || '#f5f7fa'}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Title Color</label>
          <input
            type="color"
            value={component.titleColor || '#212121'}
            onChange={(e) => handleChange('titleColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Text Color</label>
          <input
            type="color"
            value={component.textColor || '#757575'}
            onChange={(e) => handleChange('textColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Button Color</label>
          <input
            type="color"
            value={component.buttonColor || '#f50057'}
            onChange={(e) => handleChange('buttonColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Button Text Color</label>
          <input
            type="color"
            value={component.buttonTextColor || '#ffffff'}
            onChange={(e) => handleChange('buttonTextColor', e.target.value)}
          />
        </div>
      </div>
    </>
  );

  const renderNewsletterSignupEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Newsletter Content</div>
        <div className="editor-field">
          <label>Title</label>
          <input
            type="text"
            value={component.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Subscribe to our Newsletter"
          />
        </div>
        <div className="editor-field">
          <label>Description</label>
          <textarea
            value={component.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Newsletter description"
          />
        </div>
        <div className="editor-field">
          <label>Input Placeholder</label>
          <input
            type="text"
            value={component.placeholder || ''}
            onChange={(e) => handleChange('placeholder', e.target.value)}
            placeholder="e.g., Enter your email"
          />
        </div>
        <div className="editor-field">
          <label>Button Text</label>
          <input
            type="text"
            value={component.buttonText || ''}
            onChange={(e) => handleChange('buttonText', e.target.value)}
            placeholder="e.g., Subscribe"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Colors</div>
        <div className="editor-field">
          <label>Background Color</label>
          <input
            type="color"
            value={component.backgroundColor || '#f5f7fa'}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Button Color</label>
          <input
            type="color"
            value={component.buttonColor || '#3f51b5'}
            onChange={(e) => handleChange('buttonColor', e.target.value)}
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Dimensions</div>
        <div className="editor-field">
          <label>Width</label>
          <input
            type="text"
            value={component.style?.width || '400px'}
            onChange={(e) => handleStyleChange('width', e.target.value)}
            placeholder="e.g., 400px, 100%"
          />
        </div>
      </div>
    </>
  );

  const renderSocialProofEditor = () => {
    // Function to update a specific logo
    const updateLogo = (index, field, value) => {
      const updatedLogos = [...(component.logos || [])];
      if (!updatedLogos[index]) {
        updatedLogos[index] = {};
      }
      updatedLogos[index] = { ...updatedLogos[index], [field]: value };
      handleChange('logos', updatedLogos);
    };

    return (
      <>
        <div className="editor-section">
          <div className="editor-section-title">Social Proof Content</div>
          <div className="editor-field">
            <label>Title</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="e.g., Trusted by"
            />
          </div>
          <div className="editor-field">
            <label>Number of Logos</label>
            <input
              type="number"
              value={component.logos?.length || 4}
              onChange={(e) => {
                const count = parseInt(e.target.value);
                const currentLogos = component.logos || [];
                let newLogos;
                
                if (count > currentLogos.length) {
                  // Add new empty logos
                  newLogos = [
                    ...currentLogos,
                    ...Array(count - currentLogos.length).fill().map(() => ({ name: '', url: '' }))
                  ];
                } else {
                  // Remove logos
                  newLogos = currentLogos.slice(0, count);
                }
                
                handleChange('logos', newLogos);
              }}
              min="1"
              max="8"
            />
          </div>
        </div>
        
        {/* Logo Editor */}
        {(component.logos || []).map((logo, index) => (
          <div key={index} className="editor-section">
            <div className="editor-section-title">Logo {index + 1}</div>
            <div className="editor-field">
              <label>Partner Name</label>
              <input
                type="text"
                value={logo.name || ''}
                onChange={(e) => updateLogo(index, 'name', e.target.value)}
                placeholder={`Partner ${index + 1}`}
              />
            </div>
            <div className="editor-field">
              <label>Logo URL</label>
              <input
                type="text"
                value={logo.url || ''}
                onChange={(e) => updateLogo(index, 'url', e.target.value)}
                placeholder="https://example.com/logo.png"
              />
            </div>
          </div>
        ))}
        
        <div className="editor-section">
          <div className="editor-section-title">Appearance</div>
          <div className="editor-field">
            <label>Width</label>
            <input
              type="text"
              value={component.style?.width || '400px'}
              onChange={(e) => handleStyleChange('width', e.target.value)}
              placeholder="e.g., 400px, 100%"
            />
          </div>
        </div>
      </>
    );
  };

  const renderProductGridEditor = () => {
    // Function to update a specific product
    const updateProduct = (index, field, value) => {
      const updatedProducts = [...(component.products || [])];
      if (!updatedProducts[index]) {
        updatedProducts[index] = {};
      }
      updatedProducts[index] = { ...updatedProducts[index], [field]: value };
      handleChange('products', updatedProducts);
    };

    return (
      <>
        <div className="editor-section">
          <div className="editor-section-title">Product Grid Content</div>
          <div className="editor-field">
            <label>Title</label>
            <input
              type="text"
              value={component.title || ''}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="e.g., Our Products"
            />
          </div>
          <div className="editor-field">
            <label>Number of Products</label>
            <input
              type="number"
              value={component.products?.length || 6}
              onChange={(e) => {
                const count = parseInt(e.target.value);
                const currentProducts = component.products || [];
                let newProducts;
                
                if (count > currentProducts.length) {
                  // Add new empty products
                  newProducts = [
                    ...currentProducts,
                    ...Array(count - currentProducts.length).fill().map((_, i) => ({ 
                      name: `Product ${currentProducts.length + i + 1}`, 
                      price: '$19.99',
                      image: 'https://via.placeholder.com/150',
                      description: 'Short description'
                    }))
                  ];
                } else {
                  // Remove products
                  newProducts = currentProducts.slice(0, count);
                }
                
                handleChange('products', newProducts);
              }}
              min="1"
              max="12"
            />
          </div>
          <div className="editor-field">
            <label>Columns</label>
            <input
              type="number"
              value={component.columns || 3}
              onChange={(e) => handleChange('columns', parseInt(e.target.value))}
              min="1"
              max="4"
            />
          </div>
        </div>
        
        {/* Product Editor - Show first 3 products with option to show more */}
        {(component.products || []).slice(0, 3).map((product, index) => (
          <div key={index} className="editor-section">
            <div className="editor-section-title">Product {index + 1}</div>
            <div className="editor-field">
              <label>Product Name</label>
              <input
                type="text"
                value={product.name || ''}
                onChange={(e) => updateProduct(index, 'name', e.target.value)}
                placeholder={`Product ${index + 1}`}
              />
            </div>
            <div className="editor-field">
              <label>Price</label>
              <input
                type="text"
                value={product.price || ''}
                onChange={(e) => updateProduct(index, 'price', e.target.value)}
                placeholder="e.g., $19.99"
              />
            </div>
            <div className="editor-field">
              <label>Image URL</label>
              <input
                type="text"
                value={product.image || ''}
                onChange={(e) => updateProduct(index, 'image', e.target.value)}
                placeholder="https://example.com/product.jpg"
              />
            </div>
            <div className="editor-field">
              <label>Description</label>
              <input
                type="text"
                value={product.description || ''}
                onChange={(e) => updateProduct(index, 'description', e.target.value)}
                placeholder="Short product description"
              />
            </div>
          </div>
        ))}
        
        {(component.products || []).length > 3 && (
          <div className="editor-note" style={{ padding: '10px', backgroundColor: '#f5f7fa', borderRadius: '4px', marginBottom: '15px', fontSize: '14px' }}>
            {(component.products || []).length - 3} more products not shown. The same settings can be applied to them.
          </div>
        )}
        
        <div className="editor-section">
          <div className="editor-section-title">Appearance</div>
          <div className="editor-field">
            <label>Width</label>
            <input
              type="text"
              value={component.style?.width || '600px'}
              onChange={(e) => handleStyleChange('width', e.target.value)}
              placeholder="e.g., 600px, 100%"
            />
          </div>
        </div>
      </>
    );
  };

  const renderVideoEmbedEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Video Content</div>
        <div className="editor-field">
          <label>Video Title</label>
          <input
            type="text"
            value={component.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Product Demo"
          />
        </div>
        <div className="editor-field">
          <label>Video URL</label>
          <input
            type="text"
            value={component.videoUrl || ''}
            onChange={(e) => handleChange('videoUrl', e.target.value)}
            placeholder="YouTube URL or embed URL"
          />
        </div>
        <div className="editor-note" style={{ padding: '10px', backgroundColor: '#f5f7fa', borderRadius: '4px', marginBottom: '15px', fontSize: '14px' }}>
          For YouTube videos, use format: https://www.youtube.com/watch?v=VIDEO_ID
        </div>
        <div className="editor-field">
          <label>Caption</label>
          <input
            type="text"
            value={component.caption || ''}
            onChange={(e) => handleChange('caption', e.target.value)}
            placeholder="e.g., Watch our product in action"
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Dimensions</div>
        <div className="editor-field">
          <label>Width</label>
          <input
            type="text"
            value={component.style?.width || '400px'}
            onChange={(e) => handleStyleChange('width', e.target.value)}
            placeholder="e.g., 400px, 100%"
          />
        </div>
      </div>
    </>
  );

  const renderCountdownTimerEditor = () => (
    <>
      <div className="editor-section">
        <div className="editor-section-title">Countdown Content</div>
        <div className="editor-field">
          <label>Title</label>
          <input
            type="text"
            value={component.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g., Sale Ends In:"
          />
        </div>
        <div className="editor-field">
          <label>End Date</label>
          <input
            type="datetime-local"
            value={component.endDate ? new Date(component.endDate).toISOString().slice(0, 16) : ''}
            onChange={(e) => handleChange('endDate', new Date(e.target.value).toISOString())}
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Colors</div>
        <div className="editor-field">
          <label>Background Color</label>
          <input
            type="color"
            value={component.backgroundColor || '#3f51b5'}
            onChange={(e) => handleChange('backgroundColor', e.target.value)}
          />
        </div>
        <div className="editor-field">
          <label>Text Color</label>
          <input
            type="color"
            value={component.textColor || '#ffffff'}
            onChange={(e) => handleChange('textColor', e.target.value)}
          />
        </div>
      </div>
      
      <div className="editor-section">
        <div className="editor-section-title">Dimensions</div>
        <div className="editor-field">
          <label>Width</label>
          <input
            type="text"
            value={component.style?.width || '300px'}
            onChange={(e) => handleStyleChange('width', e.target.value)}
            placeholder="e.g., 300px, 100%"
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
      case 'hero-banner':
        return renderHeroBannerEditor();
      case 'category-tile':
        return renderCategoryTileEditor();
      case 'featured-products':
        return renderFeaturedProductsEditor();
      case 'testimonial':
        return renderTestimonialEditor();
      case 'promotion-banner':
        return renderPromotionBannerEditor();
      case 'newsletter-signup':
        return renderNewsletterSignupEditor();
      case 'social-proof':
        return renderSocialProofEditor();
      case 'product-grid':
        return renderProductGridEditor();
      case 'video-embed':
        return renderVideoEmbedEditor();
      case 'countdown-timer':
        return renderCountdownTimerEditor();
      default:
        return <p>No editor available for this component type.</p>;
    }
  };

  return (
    <div className="component-editor">
      <h3>Edit {component.type.replace(/-/g, ' ')}</h3>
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