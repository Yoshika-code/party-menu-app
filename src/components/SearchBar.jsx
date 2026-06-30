import React from 'react';

export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search for dish name..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        id="search-input-field"
      />
    </div>
  );
}
