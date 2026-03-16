import React, { useState, useRef, useCallback } from 'react';
import './UploadBox.css';

const UploadBox = ({ onImageUpload, uploadedFile }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFile = useCallback((file) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      alert('Please upload a PNG or JPG image.');
      return;
    }
    const url = URL.createObjectURL(file);
    onImageUpload({ file, url, name: file.name, size: file.size });
  }, [onImageUpload]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFile(file);
    e.target.value = '';
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="upload-section">
      <div className="upload-label">
        <span className="upload-label-dot" />
        <span>Diagram Upload</span>
      </div>

      {!uploadedFile ? (
        <div
          className={`upload-dropzone ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            onChange={handleInputChange}
          />
          <div className="upload-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="upload-title">Drop your diagram here</p>
          <p className="upload-sub">or <span className="upload-link">click to browse</span> &nbsp;·&nbsp; PNG, JPG supported</p>
        </div>
      ) : (
        <div className="upload-preview">
          <div className="preview-thumb">
            <img src={uploadedFile.url} alt="Uploaded diagram" />
          </div>
          <div className="preview-info">
            <div className="preview-name">{uploadedFile.name}</div>
            <div className="preview-meta">{formatSize(uploadedFile.size)}</div>
            <div className="preview-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Loaded
            </div>
          </div>
          <button
            className="replace-btn"
            onClick={() => fileInputRef.current?.click()}
            title="Replace image"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleInputChange}
            />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M1 4v6h6M23 20v-6h-6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Replace
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadBox;
