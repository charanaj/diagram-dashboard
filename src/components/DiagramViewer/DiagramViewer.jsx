import React, { useState, useRef, useCallback } from 'react';
import './DiagramViewer.css';

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.25;

const DiagramViewer = ({ imageUrl, selectedComponent }) => {
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const zoomIn = () => setZoom(z => Math.min(z + ZOOM_STEP, MAX_ZOOM));
  const zoomOut = () => setZoom(z => Math.max(z - ZOOM_STEP, MIN_ZOOM));
  const resetView = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = useCallback((e) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  }, [position]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    setPosition({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  }, [isDragging, dragStart]);

  const handleMouseUp = useCallback(() => setIsDragging(false), []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
    setZoom(z => Math.min(Math.max(z + delta, MIN_ZOOM), MAX_ZOOM));
  }, []);

  const zoomPercent = Math.round(zoom * 100);

  return (
    <div className="viewer-wrapper">
      <div className="viewer-header">
        <div className="viewer-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          Diagram Viewer
        </div>
        <div className="viewer-controls">
          <button
            className="ctrl-btn"
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            title="Zoom Out"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>

          <div className="zoom-display" onClick={resetView} title="Click to reset">
            <span className="zoom-value">{zoomPercent}</span>
            <span className="zoom-pct">%</span>
          </div>

          <button
            className="ctrl-btn"
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            title="Zoom In"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="11" y1="8" x2="11" y2="14" />
              <line x1="8" y1="11" x2="14" y2="11" />
            </svg>
          </button>

          <div className="ctrl-divider" />

          <button className="ctrl-btn" onClick={resetView} title="Reset View">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="3 3 3 8 8 8" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className={`viewer-canvas ${isDragging ? 'grabbing' : ''} ${!imageUrl ? 'empty' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        {imageUrl ? (
          <>
            <img
              src={imageUrl}
              alt="Circuit diagram"
              className="diagram-image"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
              }}
              draggable={false}
            />
            {selectedComponent && (
              <div className="component-overlay-badge">
                <span
                  className="overlay-dot"
                  style={{ background: selectedComponent.color }}
                />
                {selectedComponent.name} selected
              </div>
            )}
          </>
        ) : (
          <div className="viewer-empty">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" width="48" height="48">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <p>No diagram loaded</p>
            <span>Upload an image to get started</span>
          </div>
        )}
      </div>

      {imageUrl && (
        <div className="viewer-status">
          <span>Scroll to zoom · Drag to pan</span>
          <span className="status-zoom">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="10" height="10">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            {zoomPercent}%
          </span>
        </div>
      )}
    </div>
  );
};

export default DiagramViewer;
