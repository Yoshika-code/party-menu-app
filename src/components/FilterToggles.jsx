import React from 'react';

export default function FilterToggles({ showVeg, setShowVeg, showNonVeg, setShowNonVeg }) {
  return (
    <div className="filters-wrapper">
      <button
        id="toggle-veg"
        className={`toggle-btn veg ${showVeg ? 'active' : ''}`}
        onClick={() => setShowVeg(!showVeg)}
      >
        <span className="indicator-dot"></span>
        Veg
      </button>
      <button
        id="toggle-non-veg"
        className={`toggle-btn non-veg ${showNonVeg ? 'active' : ''}`}
        onClick={() => setShowNonVeg(!showNonVeg)}
      >
        <span className="indicator-dot"></span>
        Non-Veg
      </button>
    </div>
  );
}
