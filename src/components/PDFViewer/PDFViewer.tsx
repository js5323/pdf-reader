import React from 'react';
import { Document, Page } from 'react-pdf';
import WelcomeScreen from './WelcomeScreen';
import LoadingOverlay from './LoadingOverlay';
import './PDFViewer.css';

export interface PDFViewerProps {
  file: File | string | null;
  pageNumber: number;
  scale: number;
  loading: boolean;
  isToolbarVisible: boolean;
  onLoadStart: () => void;
  onLoadSuccess: ({ numPages }: { numPages: number }) => void;
  onLoadError: (error: Error) => void;
  onToggleToolbar: () => void;
  onOpenFile: () => void;
}

const PDFViewer: React.FC<PDFViewerProps> = ({
  file,
  pageNumber,
  scale,
  loading,
  isToolbarVisible,
  onLoadStart,
  onLoadSuccess,
  onLoadError,
  onToggleToolbar,
  onOpenFile,
}) => {
  return (
    <div className="pdf-viewer">
      {!isToolbarVisible && (
        <button className="toolbar-toggle" onClick={onToggleToolbar} title="显示工具栏">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path fill="currentColor" d="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" />
          </svg>
        </button>
      )}
      
      {loading && <LoadingOverlay />}
      
      {file && (
        <div className="pdf-content">
          <Document
            file={file}
            onLoadStart={onLoadStart}
            onLoadSuccess={onLoadSuccess}
            onLoadError={onLoadError}
            className="pdf-document"
          >
            <Page
              pageNumber={pageNumber}
              scale={scale}
              className="pdf-page"
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </Document>
        </div>
      )}
      
      {!file && <WelcomeScreen onOpenFile={onOpenFile} />}
    </div>
  );
};

export default PDFViewer;
