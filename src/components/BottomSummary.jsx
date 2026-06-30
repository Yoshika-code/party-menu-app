import React from 'react';

export default function BottomSummary({ totalCount, onContinue }) {
  const isDisabled = totalCount === 0;

  return (
    <div className="bottom-summary-container" id="selection-summary-bar">
      <div className="bottom-summary-content">
        <div className="summary-info">
          <span className="summary-title">Selected Dishes</span>
          <span className="summary-count">
            <span>{totalCount}</span> {totalCount === 1 ? 'Dish' : 'Dishes'}
          </span>
        </div>
        
        <button
          type="button"
          className="btn-continue"
          disabled={isDisabled}
          onClick={onContinue}
          id="btn-continue-party"
        >
          Continue Selection {totalCount > 0 && `(${totalCount})`} ➜
        </button>
      </div>
    </div>
  );
}
