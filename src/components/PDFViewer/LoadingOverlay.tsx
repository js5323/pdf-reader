import React from 'react';

const LoadingOverlay: React.FC = () => {
  return (
    <div className="loading-overlay">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <span>加载中...</span>
      </div>
    </div>
  );
};

export default LoadingOverlay;
