import React from 'react';

export default function CategoryTabs({
  categories,
  activeCategory,
  setActiveCategory,
  getSelectedCountByCategory
}) {
  return (
    <div className="tabs-container">
      {categories.map((category) => {
        const count = getSelectedCountByCategory(category);
        const isActive = activeCategory === category;
        
        return (
          <button
            key={category}
            id={`tab-${category.toLowerCase().replace(' ', '-')}`}
            className={`tab-button ${isActive ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            <span className="tab-name">{category}</span>
            <span className="tab-count">
              {count} selected
            </span>
          </button>
        );
      })}
    </div>
  );
}
