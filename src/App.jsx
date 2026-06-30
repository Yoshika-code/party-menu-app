import React, { useState, useMemo } from 'react';
import menuData from './data/menu.json';
import SearchBar from './components/SearchBar';
import FilterToggles from './components/FilterToggles';
import CategoryTabs from './components/CategoryTabs';
import DishList from './components/DishList';
import IngredientScreen from './components/IngredientScreen';
import BottomSummary from './components/BottomSummary';

export default function App() {
  // Filters & Tabs State
  const [activeCategory, setActiveCategory] = useState('Starter');
  const [searchQuery, setSearchQuery] = useState('');
  const [showVeg, setShowVeg] = useState(false);
  const [showNonVeg, setShowNonVeg] = useState(false);

  // Selections state (stores dish IDs)
  const [selectedDishIds, setSelectedDishIds] = useState(new Set());
  
  // Navigation state (stores the dish object currently being viewed for ingredients, or null)
  const [viewingDish, setViewingDish] = useState(null);

  // Success Modal State
  const [showModal, setShowModal] = useState(false);

  // Calculate selected count per category
  const getSelectedCountByCategory = (category) => {
    return menuData.dishes.filter(
      (dish) => dish.category === category && selectedDishIds.has(dish.id)
    ).length;
  };

  // Toggle dish selection handler
  const handleToggleSelect = (dishId) => {
    setSelectedDishIds((prev) => {
      const updated = new Set(prev);
      if (updated.has(dishId)) {
        updated.delete(dishId);
      } else {
        updated.add(dishId);
      }
      return updated;
    });
  };

  // Filter menu items based on category, search, and type
  const filteredDishes = useMemo(() => {
    return menuData.dishes.filter((dish) => {
      // 1. Category check
      if (dish.category !== activeCategory) return false;

      // 2. Search check (case-insensitive)
      if (
        searchQuery &&
        !dish.name.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      // 3. Veg / Non-Veg toggles
      // If both are checked or both are unchecked, display all.
      if ((showVeg && showNonVeg) || (!showVeg && !showNonVeg)) {
        return true;
      }
      if (showVeg) {
        return dish.type.toLowerCase() === 'veg';
      }
      if (showNonVeg) {
        return dish.type.toLowerCase() === 'non-veg';
      }
      
      return true;
    });
  }, [activeCategory, searchQuery, showVeg, showNonVeg]);

  // Total selected dishes count
  const totalSelectedCount = selectedDishIds.size;

  // Selected dishes objects for summary modal
  const selectedDishes = useMemo(() => {
    return menuData.dishes.filter((dish) => selectedDishIds.has(dish.id));
  }, [selectedDishIds]);

  return (
    <>
      {/* Header */}
      <header className="app-header">
        <h1 className="app-logo">FeastFlow</h1>
        <p className="app-subtitle">
          Curate the perfect menu for your party. Browse, filter, select your dishes, and view ingredients instantly.
        </p>
      </header>

      {/* Main Content Router */}
      {viewingDish ? (
        <IngredientScreen 
          dish={viewingDish} 
          onBack={() => setViewingDish(null)} 
        />
      ) : (
        <main>
          {/* Controls Section */}
          <section className="controls-container">
            <SearchBar 
              searchQuery={searchQuery} 
              setSearchQuery={setSearchQuery} 
            />
            <FilterToggles
              showVeg={showVeg}
              setShowVeg={setShowVeg}
              showNonVeg={showNonVeg}
              setShowNonVeg={setShowNonVeg}
            />
          </section>

          {/* Categories Tab Navigation */}
          <CategoryTabs
            categories={menuData.categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            getSelectedCountByCategory={getSelectedCountByCategory}
          />

          {/* Dish List Grid */}
          <DishList
            dishes={filteredDishes}
            selectedDishIds={selectedDishIds}
            onToggleSelect={handleToggleSelect}
            onViewIngredients={(dish) => setViewingDish(dish)}
          />

          {/* Selection Bottom summary */}
          <BottomSummary
            totalCount={totalSelectedCount}
            onContinue={() => setShowModal(true)}
          />
        </main>
      )}

      {/* Premium Glassmorphic Success Confirmation Modal */}
      {showModal && (
        <div className="modal-backdrop" id="confirmation-modal">
          <div className="modal-content">
            <button className="modal-close" onClick={() => setShowModal(false)}>
              ✕
            </button>
            <div className="modal-header">
              <span className="modal-icon">🎉</span>
              <h2>Menu Selection Confirmed!</h2>
              <p>Your party menu is locked in. Here is your selected menu:</p>
            </div>
            
            <div className="modal-list">
              {selectedDishes.map((dish) => (
                <div key={dish.id} className="modal-list-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={`type-badge-dot ${dish.type.toLowerCase() === 'veg' ? 'veg' : 'non-veg'}`}></span>
                    <span className="modal-item-name">{dish.name}</span>
                  </div>
                  <span className="modal-item-category">{dish.category}</span>
                </div>
              ))}
            </div>

            <div className="modal-summary">
              <span>Total Selected Items:</span>
              <strong>{totalSelectedCount} {totalSelectedCount === 1 ? 'Dish' : 'Dishes'}</strong>
            </div>

            <button 
              type="button" 
              className="btn-continue" 
              style={{ width: '100%', justifyContent: 'center', marginTop: '24px' }}
              onClick={() => setShowModal(false)}
            >
              Done & Back to Menu
            </button>
          </div>
        </div>
      )}
    </>
  );
}
