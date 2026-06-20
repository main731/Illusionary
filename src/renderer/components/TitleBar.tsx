import React from 'react';
import './TitleBar.css';

const TitleBar: React.FC = () => {
  return (
    <div className="title-bar" data-tauri-drag-region>
      <div className="title-bar-content">
        <span className="title-bar-text">Illusionary</span>
      </div>
      <div className="title-bar-controls">
        <button className="title-bar-button minimize">_</button>
        <button className="title-bar-button maximize">□</button>
        <button className="title-bar-button close">✕</button>
      </div>
    </div>
  );
};

export default TitleBar;
