import React from 'react';

interface NavigationControlsProps {
  pageNumber: number;
  numPages: number;
  pageInput: string;
  onPrevPage: () => void;
  onNextPage: () => void;
  onPageInputChange: (value: string) => void;
  onPageInputSubmit: () => void;
  onPageInputKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

const NavigationControls: React.FC<NavigationControlsProps> = ({
  pageNumber,
  numPages,
  pageInput,
  onPrevPage,
  onNextPage,
  onPageInputChange,
  onPageInputSubmit,
  onPageInputKeyDown,
}) => {
  return (
    <>
      <button 
        className="toolbar-btn nav-btn" 
        onClick={onPrevPage} 
        disabled={pageNumber <= 1}
        title="上一页"
      >
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" />
        </svg>
      </button>
      
      <div className="page-input-container">
        <input
          type="text"
          value={pageInput}
          onChange={(e) => onPageInputChange(e.target.value)}
          onBlur={onPageInputSubmit}
          onKeyDown={onPageInputKeyDown}
          className="page-input"
          title="当前页码"
        />
        <span className="page-separator">of</span>
        <span className="total-pages">{numPages}</span>
      </div>
      
      <button 
        className="toolbar-btn nav-btn" 
        onClick={onNextPage} 
        disabled={pageNumber >= numPages}
        title="下一页"
      >
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
        </svg>
      </button>
    </>
  );
};

export default NavigationControls;
