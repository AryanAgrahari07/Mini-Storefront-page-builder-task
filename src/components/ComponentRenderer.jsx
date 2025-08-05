import React, { useEffect, useState } from 'react';

const ComponentRenderer = ({ component }) => {
  // For countdown timer
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00'
  });

  // Calculate time left for countdown timer
  useEffect(() => {
    if (component.type === 'countdown-timer' && component.endDate) {
      const timer = setInterval(() => {
        const now = new Date().getTime();
        const endDate = new Date(component.endDate).getTime();
        const distance = endDate - now;
        
        if (distance < 0) {
          // Timer expired
          setTimeLeft({
            days: '00',
            hours: '00',
            minutes: '00',
            seconds: '00'
          });
          clearInterval(timer);
        } else {
          // Calculate time units
          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);
          
          setTimeLeft({
            days: days.toString().padStart(2, '0'),
            hours: hours.toString().padStart(2, '0'),
            minutes: minutes.toString().padStart(2, '0'),
            seconds: seconds.toString().padStart(2, '0')
          });
        }
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [component.type, component.endDate]);

  // Generate star rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 5);
    const halfStar = rating % 1 >= 0.5;
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`star-${i}`} style={{ color: '#ffc107' }}>★</span>);
    }
    
    // Half star
    if (halfStar) {
      stars.push(<span key="half-star" style={{ color: '#ffc107' }}>★</span>);
    }
    
    // Empty stars
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} style={{ color: '#e0e0e0' }}>★</span>);
    }
    
    return stars;
  };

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

    case 'hero-banner':
      return (
        <div style={{...component.style, position: 'relative', overflow: 'hidden'}} className="hero-banner">
          <div style={{ 
            width: '100%', 
            height: '100%', 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            backgroundImage: `url(${component.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: component.overlay ? 'brightness(0.7)' : 'none',
            zIndex: 0 
          }}></div>
          <div style={{ 
            position: 'relative', 
            zIndex: 1, 
            padding: '30px', 
            display: 'flex',
            flexDirection: 'column',
            justifyContent: component.verticalAlignment || 'center',
            alignItems: component.horizontalAlignment || 'center',
            textAlign: component.textAlignment || 'center',
            height: '100%'
          }}>
            {component.showBadge && component.badgeText && (
              <div style={{
                backgroundColor: component.badgeColor || '#f50057',
                color: '#fff',
                padding: '5px 10px',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: 'bold',
                marginBottom: '15px',
                display: 'inline-block',
                alignSelf: component.horizontalAlignment || 'center'
              }}>
                {component.badgeText}
              </div>
            )}
            <h2 style={{ 
              color: component.titleColor || '#fff', 
              margin: '0 0 15px 0',
              fontSize: component.titleSize || '32px',
              fontWeight: 'bold',
              textShadow: component.textShadow ? '1px 1px 3px rgba(0,0,0,0.5)' : 'none'
            }}>{component.title}</h2>
            <p style={{ 
              color: component.subtitleColor || '#fff',
              fontSize: component.subtitleSize || '18px',
              marginBottom: '20px',
              maxWidth: '600px',
              textShadow: component.textShadow ? '1px 1px 2px rgba(0,0,0,0.5)' : 'none'
            }}>{component.subtitle}</p>
            {component.buttonText && (
              <button style={{ 
                backgroundColor: component.buttonColor || '#3f51b5',
                color: component.buttonTextColor || '#fff',
                padding: '12px 24px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '16px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
                transition: 'all 0.2s ease',
                alignSelf: component.horizontalAlignment || 'center'
              }}>
                {component.buttonText}
              </button>
            )}
          </div>
        </div>
      );

    case 'category-tile':
      return (
        <div style={component.style} className="category-tile">
          <img 
            src={component.image} 
            alt={component.title} 
            style={{ width: '100%', height: '100px', objectFit: 'cover' }}
          />
          <h3 style={{ textAlign: 'center', margin: '10px 0' }}>{component.title}</h3>
        </div>
      );

    case 'featured-products':
      return (
        <div style={component.style} className="featured-products">
          <h3 style={{ marginBottom: '15px' }}>{component.title || 'Featured Products'}</h3>
          <div style={{ display: 'flex', gap: '15px', overflowX: 'auto' }}>
            {(component.products || []).map((product, index) => (
              <div key={index} style={{ 
                minWidth: '150px', 
                border: '1px solid #e0e0e0', 
                borderRadius: '8px', 
                padding: '10px',
                backgroundColor: '#fff'
              }}>
                <div style={{ 
                  width: '100%', 
                  height: '100px', 
                  backgroundImage: product.image ? `url(${product.image})` : 'none',
                  backgroundColor: product.image ? 'transparent' : '#f5f5f5',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  marginBottom: '10px',
                  borderRadius: '4px'
                }}></div>
                <h4 style={{ margin: '5px 0', fontSize: '14px' }}>{product.name || `Product ${index + 1}`}</h4>
                <p style={{ margin: '5px 0', fontWeight: 'bold', color: '#e91e63' }}>{product.price || '$19.99'}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'testimonial':
      return (
        <div style={component.style} className="testimonial">
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>
            {renderStars(component.rating)}
          </div>
          <p style={{ fontStyle: 'italic', marginBottom: '10px' }}>{component.quote || "This product changed my life! I couldn't be happier with my purchase."}</p>
          <div style={{ fontWeight: 'bold' }}>{component.author || "Happy Customer"}</div>
          <div style={{ fontSize: '14px', color: '#757575' }}>{component.position || "Verified Buyer"}</div>
          {component.showAvatar && component.avatarUrl && (
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              overflow: 'hidden',
              margin: '15px auto 0',
              border: '2px solid #e0e0e0'
            }}>
              <img 
                src={component.avatarUrl} 
                alt={component.author || "Customer"} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          )}
        </div>
      );

    case 'promotion-banner':
      return (
        <div style={{...component.style, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: component.backgroundColor || '#f5f7fa'}} className="promotion-banner">
          <div style={{ padding: '15px', textAlign: 'center' }}>
            <h3 style={{ color: component.titleColor || '#212121', margin: '0 0 10px 0' }}>{component.title || 'Special Offer!'}</h3>
            <p style={{ color: component.textColor || '#757575' }}>{component.description || 'Use code SAVE20 for 20% off your first order'}</p>
            {component.buttonText && (
              <button style={{ 
                backgroundColor: component.buttonColor || '#f50057',
                color: component.buttonTextColor || '#fff',
                padding: '8px 15px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '10px'
              }}>
                {component.buttonText}
              </button>
            )}
          </div>
        </div>
      );

    case 'newsletter-signup':
      return (
        <div style={{...component.style, padding: '20px', backgroundColor: component.backgroundColor || '#f5f7fa'}} className="newsletter-signup">
          <h3 style={{ marginBottom: '10px' }}>{component.title || 'Subscribe to our Newsletter'}</h3>
          <p style={{ marginBottom: '15px' }}>{component.description || 'Stay updated with our latest offers and products'}</p>
          <div style={{ display: 'flex' }}>
            <input 
              type="text" 
              placeholder={component.placeholder || "Enter your email"} 
              style={{ 
                flex: 1, 
                padding: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '4px 0 0 4px',
                outline: 'none'
              }} 
            />
            <button style={{ 
              backgroundColor: component.buttonColor || '#3f51b5',
              color: '#fff',
              padding: '10px 15px',
              border: 'none',
              borderRadius: '0 4px 4px 0',
              cursor: 'pointer'
            }}>
              {component.buttonText || 'Subscribe'}
            </button>
          </div>
        </div>
      );

    case 'social-proof':
      return (
        <div style={component.style} className="social-proof">
          <h3 style={{ marginBottom: '15px', textAlign: 'center' }}>{component.title || 'Trusted by'}</h3>
          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
            {(component.logos || []).map((logo, index) => (
              <div key={index} style={{ 
                width: '80px', 
                height: '80px', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px'
              }}>
                {logo.url ? (
                  <img 
                    src={logo.url} 
                    alt={logo.name || `Partner ${index + 1}`} 
                    style={{ 
                      maxWidth: '100%', 
                      maxHeight: '100%', 
                      objectFit: 'contain' 
                    }}
                  />
                ) : (
                  <div style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#f5f5f5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    color: '#757575',
                    fontWeight: 'bold',
                    fontSize: '12px'
                  }}>
                    Logo {index + 1}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case 'product-grid':
      return (
        <div style={component.style} className="product-grid">
          <h3 style={{ marginBottom: '15px' }}>{component.title || 'Our Products'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${component.columns || 3}, 1fr)`, gap: '15px' }}>
            {(component.products || []).map((product, index) => (
              <div key={index} style={{ 
                border: '1px solid #e0e0e0', 
                borderRadius: '8px', 
                padding: '10px',
                backgroundColor: '#fff'
              }}>
                <div style={{ 
                  width: '100%', 
                  height: '120px', 
                  backgroundImage: product.image ? `url(${product.image})` : 'none',
                  backgroundColor: product.image ? 'transparent' : '#f5f5f5',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  marginBottom: '10px',
                  borderRadius: '4px'
                }}></div>
                <h4 style={{ margin: '5px 0', fontSize: '14px' }}>{product.name || `Product ${index + 1}`}</h4>
                <p style={{ margin: '5px 0', fontWeight: 'bold', color: '#e91e63' }}>{product.price || '$19.99'}</p>
                {product.description && (
                  <p style={{ margin: '5px 0', fontSize: '12px', color: '#757575' }}>{product.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case 'video-embed':
      return (
        <div style={component.style} className="video-embed">
          {component.videoUrl ? (
            <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%' }}>
              <iframe
                src={component.videoUrl.includes('youtube.com') ? 
                  component.videoUrl.replace('watch?v=', 'embed/') : 
                  component.videoUrl}
                title={component.title || 'Video'}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 'none'
                }}
                allowFullScreen
              ></iframe>
            </div>
          ) : (
            <div style={{ 
              width: '100%', 
              height: '200px', 
              backgroundColor: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '40px', marginBottom: '10px' }}>▶️</div>
                <p>{component.title || 'Video Preview'}</p>
              </div>
            </div>
          )}
          {component.caption && (
            <p style={{ marginTop: '10px', fontSize: '14px', color: '#757575' }}>{component.caption}</p>
          )}
        </div>
      );

    case 'countdown-timer':
      return (
        <div style={{...component.style, textAlign: 'center', padding: '15px'}} className="countdown-timer">
          <h3 style={{ marginBottom: '15px' }}>{component.title || 'Sale Ends In:'}</h3>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
            <div style={{ 
              padding: '10px', 
              backgroundColor: component.backgroundColor || '#3f51b5',
              color: component.textColor || '#fff',
              borderRadius: '4px',
              minWidth: '50px'
            }}>
              {timeLeft.days}
              <div style={{ fontSize: '12px' }}>Days</div>
            </div>
            <div style={{ 
              padding: '10px', 
              backgroundColor: component.backgroundColor || '#3f51b5',
              color: component.textColor || '#fff',
              borderRadius: '4px',
              minWidth: '50px'
            }}>
              {timeLeft.hours}
              <div style={{ fontSize: '12px' }}>Hours</div>
            </div>
            <div style={{ 
              padding: '10px', 
              backgroundColor: component.backgroundColor || '#3f51b5',
              color: component.textColor || '#fff',
              borderRadius: '4px',
              minWidth: '50px'
            }}>
              {timeLeft.minutes}
              <div style={{ fontSize: '12px' }}>Mins</div>
            </div>
            <div style={{ 
              padding: '10px', 
              backgroundColor: component.backgroundColor || '#3f51b5',
              color: component.textColor || '#fff',
              borderRadius: '4px',
              minWidth: '50px'
            }}>
              {timeLeft.seconds}
              <div style={{ fontSize: '12px' }}>Secs</div>
            </div>
          </div>
        </div>
      );
    
    default:
      return <div>Unknown component type</div>;
  }
};

export default ComponentRenderer;