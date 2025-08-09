import React from 'react';
import FileControls from './FileControls';
import NavigationControls from './NavigationControls';
import ZoomControls from './ZoomControls';
import './PDFToolbar.css';

export interface PDFToolbarProps {
  isVisible: boolean;
  file: File | null;
  fileName: string;
  pageNumber: number;
  numPages: number;
  scale: number;
  fitMode: 'auto' | 'page-width' | 'page-height' | 'page-fit' | 'custom';
  pageInput: string;
  onOpenFile: () => void;
  onDownload: () => void;
  onPrint: () => void;
  onPrevPage: () => void;
  onNextPage: () => void;
  onPageInputChange: (value: string) => void;
  onPageInputSubmit: () => void;
  onPageInputKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitModeChange: (mode: 'auto' | 'page-width' | 'page-height' | 'page-fit' | 'custom') => void;
  onToggleToolbar: () => void;
}

const PDFToolbar: React.FC<PDFToolbarProps> = ({
  isVisible,
  file,
  fileName,
  pageNumber,
  numPages,
  scale,
  fitMode,
  pageInput,
  onOpenFile,
  onDownload,
  onPrint,
  onPrevPage,
  onNextPage,
  onPageInputChange,
  onPageInputSubmit,
  onPageInputKeyDown,
  onZoomIn,
  onZoomOut,
  onFitModeChange,
  onToggleToolbar,
}) => {
  return (
    <div className={`pdf-toolbar ${isVisible ? 'visible' : 'hidden'}`}>
      <div className="toolbar-left">
        <FileControls
          file={file}
          fileName={fileName}
          onOpenFile={onOpenFile}
          onDownload={onDownload}
          onPrint={onPrint}
        />
      </div>
      
      <div className="toolbar-center">
        {file && (
          <NavigationControls
            pageNumber={pageNumber}
            numPages={numPages}
            pageInput={pageInput}
            onPrevPage={onPrevPage}
            onNextPage={onNextPage}
            onPageInputChange={onPageInputChange}
            onPageInputSubmit={onPageInputSubmit}
            onPageInputKeyDown={onPageInputKeyDown}
          />
        )}
      </div>
      
      <div className="toolbar-right">
        {file && (
          <ZoomControls
            scale={scale}
            fitMode={fitMode}
            onZoomIn={onZoomIn}
            onZoomOut={onZoomOut}
            onFitModeChange={onFitModeChange}
          />
        )}
        
        <button className="toolbar-btn" onClick={onToggleToolbar} title="隐藏工具栏">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path fill="currentColor" d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default PDFToolbar;
