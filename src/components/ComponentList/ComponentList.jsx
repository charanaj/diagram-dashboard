import React from 'react';
import './ComponentList.css';

const ComponentList = ({ components, selectedId, onSelect, loading }) => {
  return (
    <div className="complist-wrapper">
      <div className="complist-header">
        <div className="complist-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
            <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Components
        </div>
        <div className="complist-count">
          {loading ? (
            <span className="count-loading">…</span>
          ) : (
            <span>{components.length}</span>
          )}
        </div>
      </div>

      <div className="complist-body">
        {loading ? (
          <div className="complist-loading">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="skeleton-item">
                <div className="skeleton-icon" />
                <div className="skeleton-lines">
                  <div className="skeleton-line long" />
                  <div className="skeleton-line short" />
                </div>
              </div>
            ))}
          </div>
        ) : components.length === 0 ? (
          <div className="complist-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" width="32" height="32">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>No components found</span>
          </div>
        ) : (
          <ul className="complist-items">
            {components.map((comp, index) => {
              const isSelected = comp.id === selectedId;
              return (
                <li
                  key={comp.id}
                  className={`comp-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelect(isSelected ? null : comp)}
                  style={{ '--comp-color': comp.color, '--index': index }}
                >
                  <div className="comp-icon" style={{ background: `${comp.color}18`, borderColor: `${comp.color}40` }}>
                    <span style={{ color: comp.color }}>{comp.symbol}</span>
                  </div>
                  <div className="comp-info">
                    <span className="comp-name">{comp.name}</span>
                    <span className="comp-desc">{comp.description}</span>
                  </div>
                  <div className="comp-id">#{String(comp.id).padStart(2, '0')}</div>
                  {isSelected && (
                    <div className="comp-selected-indicator" />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {!loading && selectedId && (
        <div className="complist-footer">
          <button className="clear-selection" onClick={() => onSelect(null)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            Clear selection
          </button>
        </div>
      )}
    </div>
  );
};

export default ComponentList;
