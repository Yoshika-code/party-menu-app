import React from 'react';

export default function IngredientScreen({ dish, onBack }) {
  if (!dish) return null;

  const { name, description, image, ingredients, type } = dish;
  const isVeg = type.toLowerCase() === 'veg';

  return (
    <div className="ingredient-screen" id="ingredient-details-screen">
      <div className="back-header">
        <button 
          type="button" 
          className="btn-back" 
          onClick={onBack}
          id="btn-back-to-menu"
        >
          ← Back to Menu
        </button>
      </div>

      <div className="ingredient-hero">
        <div className="hero-image-wrapper">
          <img 
            src={image} 
            alt={name} 
            className="hero-image"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600";
            }}
          />
        </div>
        
        <div className="hero-details">
          <span className={`type-badge ${isVeg ? 'veg' : 'non-veg'}`} style={{ position: 'static', alignSelf: 'flex-start', marginBottom: '12px' }}>
            <span className="badge-dot"></span>
            {type}
          </span>
          <h2 className="ingredient-title">{name}</h2>
          <p className="ingredient-desc">{description}</p>
        </div>
      </div>

      <div className="ingredients-section">
        <h3 className="ingredients-section-title">Ingredients Required</h3>
        <div className="ingredients-list" id="ingredients-list-container">
          {ingredients && ingredients.length > 0 ? (
            ingredients.map((ing, idx) => (
              <div key={idx} className="ingredient-item">
                <span className="ingredient-name">{ing.name}</span>
                <span className="ingredient-qty">{ing.quantity}</span>
              </div>
            ))
          ) : (
            <p style={{ color: 'var(--text-muted)' }}>No ingredients list available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
