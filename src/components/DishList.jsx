import React from 'react';
import DishCard from './DishCard';

export default function DishList({ 
  dishes, 
  selectedDishIds, 
  onToggleSelect, 
  onViewIngredients 
}) {
  if (dishes.length === 0) {
    return (
      <div className="no-results" id="no-results-found">
        <h3>No Dishes Found</h3>
        <p style={{ marginTop: '8px', color: 'var(--text-muted)' }}>
          Try resetting your filters or adjusting your search query.
        </p>
      </div>
    );
  }

  return (
    <div className="dish-grid" id="dish-list-grid">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          isSelected={selectedDishIds.has(dish.id)}
          onToggleSelect={() => onToggleSelect(dish.id)}
          onViewIngredients={() => onViewIngredients(dish)}
        />
      ))}
    </div>
  );
}
