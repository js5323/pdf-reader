import React from 'react';

interface FileControlsProps {
  file: File | null;
  fileName: string;
  onOpenFile: () => void;
  onDownload: () => void;
  onPrint: () => void;
}

const FileControls: React.FC<FileControlsProps> = ({
  file,
  fileName,
  onOpenFile,
  onDownload,
  onPrint,
}) => {
  return (
    <>
      <button className="toolbar-btn" onClick={onOpenFile} title="打开文件">
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
        </svg>
      </button>
      
      <button className="toolbar-btn" onClick={onDownload} disabled={!file} title="下载">
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" />
        </svg>
      </button>
      
      <button className="toolbar-btn" onClick={onPrint} disabled={!file} title="打印">
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z" />
        </svg>
      </button>
      
      <div className="toolbar-separator"></div>
      
      <div className="document-info">
        {file && (
          <span className="document-name" title={fileName}>
            {fileName.length > 20 ? `${fileName.substring(0, 20)}...` : fileName}
          </span>
        )}
      </div>
    </>
  );
};

export default FileControls;
