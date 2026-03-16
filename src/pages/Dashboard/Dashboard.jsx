import React, { useState, useEffect } from 'react';
import UploadBox from '../../components/UploadBox/UploadBox';
import DiagramViewer from '../../components/DiagramViewer/DiagramViewer';
import ComponentList from '../../components/ComponentList/ComponentList';
import { fetchComponents } from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchComponents()
      .then(data => {
        setComponents(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleImageUpload = (fileData) => {
    if (uploadedFile?.url) {
      URL.revokeObjectURL(uploadedFile.url);
    }
    setUploadedFile(fileData);
    setSelectedComponent(null);
  };

  const handleSelectComponent = (comp) => {
    setSelectedComponent(comp);
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dash-header">
        <div className="dash-logo">
          <div className="logo-mark">
            <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
              <rect x="2" y="2" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.9"/>
              <rect x="11" y="2" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.6"/>
              <rect x="2" y="11" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.6"/>
              <rect x="11" y="11" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.3"/>
            </svg>
          </div>
          <span className="logo-text">DiagramBoard</span>
        </div>

        <div className="dash-status">
          <div className={`status-indicator ${uploadedFile ? 'active' : ''}`}>
            <div className="status-dot" />
            {uploadedFile ? 'Diagram loaded' : 'No diagram'}
          </div>
          {selectedComponent && (
            <div className="selected-badge" style={{ '--color': selectedComponent.color }}>
              <span className="selected-dot" />
              {selectedComponent.name}
            </div>
          )}
        </div>
      </header>

      <main className="dash-main">
        {/* Upload section */}
        <section className="dash-upload">
          <UploadBox
            onImageUpload={handleImageUpload}
            uploadedFile={uploadedFile}
          />
        </section>

        {/* Two-column workspace */}
        <section className="dash-workspace">
          <div className="workspace-viewer">
            <DiagramViewer
              imageUrl={uploadedFile?.url || null}
              selectedComponent={selectedComponent}
            />
          </div>
          <div className="workspace-sidebar">
            <ComponentList
              components={components}
              selectedId={selectedComponent?.id || null}
              onSelect={handleSelectComponent}
              loading={loading}
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
