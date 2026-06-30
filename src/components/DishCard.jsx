import React from 'react';

export default function DishCard({ dish, isSelected, onToggleSelect, onViewIngredients }) {
  const { id, name, description, image, type } = dish;
  const isVeg = type.toLowerCase() === 'veg';

  return (
    <div 
      className={`dish-card ${isSelected ? 'selected' : ''}`}
      id={`dish-card-${id}`}
    >
      {isSelected && (
        <div className="selected-check" title="Selected for Party">
          ✓
        </div>
      )}
      
      <div className="dish-image-wrapper">
        <img 
          src={image} 
          alt={name} 
          className="dish-image"
          onError={(e) => {
            // Fallback just in case assets have issue loading
            e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400";
          }}
        />
        <span className={`type-badge ${isVeg ? 'veg' : 'non-veg'}`}>
          <span className="badge-dot"></span>
          {type}
        </span>
      </div>

      <div className="dish-info">
        <h3 className="dish-name">{name}</h3>
        <p className="dish-desc">{description}</p>
        
        <div className="dish-footer">
          <button 
            type="button"
            className="btn-ingredient"
            onClick={onViewIngredients}
            id={`btn-ingredients-${id}`}
          >
            Ingredient ➜
          </button>
          
          <button
            type="button"
            className={`btn-add-remove ${isSelected ? 'btn-remove' : 'btn-add'}`}
            onClick={onToggleSelect}
            id={`btn-toggle-select-${id}`}
          >
            {isSelected ? 'Remove' : 'Add to Party'}
          </button>
        </div>
      </div>
    </div>
  );
}
