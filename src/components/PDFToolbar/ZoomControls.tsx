import React from 'react';

interface ZoomControlsProps {
  scale: number;
  fitMode: 'auto' | 'page-width' | 'page-height' | 'page-fit' | 'custom';
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitModeChange: (mode: 'auto' | 'page-width' | 'page-height' | 'page-fit' | 'custom') => void;
}

const ZoomControls: React.FC<ZoomControlsProps> = ({
  scale,
  fitMode,
  onZoomIn,
  onZoomOut,
  onFitModeChange,
}) => {
  return (
    <>
      <button 
        className="toolbar-btn zoom-btn" 
        onClick={onZoomOut} 
        disabled={scale <= 0.25}
        title="缩小"
      >
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M15.5,14H14.71L14.43,13.73C15.41,12.59 16,11.11 16,9.5A6.5,6.5 0 0,0 9.5,3A6.5,6.5 0 0,0 3,9.5A6.5,6.5 0 0,0 9.5,16C11.11,16 12.59,15.41 13.73,14.43L14,14.71V15.5L20,21.5L21.5,20L15.5,14M9.5,14C7,14 5,12 5,9.5C5,7 7,5 9.5,5C12,5 14,7 14,9.5C14,12 12,14 9.5,14M7,9H12V10H7V9Z" />
        </svg>
      </button>
      
      <div className="zoom-display">
        <span className="zoom-percentage">{Math.round(scale * 100)}%</span>
      </div>
      
      <button 
        className="toolbar-btn zoom-btn" 
        onClick={onZoomIn} 
        disabled={scale >= 5.0}
        title="放大"
      >
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M15.5,14H14.71L14.43,13.73C15.41,12.59 16,11.11 16,9.5A6.5,6.5 0 0,0 9.5,3A6.5,6.5 0 0,0 3,9.5A6.5,6.5 0 0,0 9.5,16C11.11,16 12.59,15.41 13.73,14.43L14,14.71V15.5L20,21.5L21.5,20L15.5,14M9.5,14C7,14 5,12 5,9.5C5,7 7,5 9.5,5C12,5 14,7 14,9.5C14,12 12,14 9.5,14M10,9H12V10H10V12H9V10H7V9H9V7H10V9Z" />
        </svg>
      </button>
      
      <div className="toolbar-separator"></div>
      
      <div className="fit-controls">
        <select 
          value={fitMode} 
          onChange={(e) => onFitModeChange(e.target.value as any)}
          className="fit-select"
          title="适应页面"
        >
          <option value="auto">自动</option>
          <option value="page-width">适应宽度</option>
          <option value="page-height">适应高度</option>
          <option value="page-fit">适应页面</option>
          <option value="custom">自定义</option>
        </select>
      </div>
    </>
  );
};

export default ZoomControls;
