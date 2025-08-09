import React, { useState, useCallback, useRef, useEffect } from 'react';
import { pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import PDFToolbar from './PDFToolbar/PDFToolbar';
import PDFViewer from './PDFViewer/PDFViewer';
import { getPdfUrlFromParams, isValidPdfUrl, getFileNameFromPath } from '../utils/urlUtils';
import './PDFReader.css';

// 设置 PDF.js worker - 使用 public 目录中的 worker 文件
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

export interface PDFReaderProps {
  /** 外部传入的PDF文件URL */
  pdfUrl?: string;
  /** 是否从URL参数中获取PDF路径 */
  enableUrlParams?: boolean;
  /** 初始页码 */
  initialPage?: number;
  /** 初始缩放比例 */
  initialScale?: number;
  /** 是否显示工具栏 */
  showToolbar?: boolean;
  /** 工具栏是否默认可见 */
  toolbarVisible?: boolean;
  /** 自定义类名 */
  className?: string;
  /** PDF加载完成回调 */
  onDocumentLoad?: (numPages: number) => void;
  /** 页面变更回调 */
  onPageChange?: (pageNumber: number) => void;
  /** 缩放变更回调 */
  onScaleChange?: (scale: number) => void;
}

type FitMode = 'auto' | 'page-width' | 'page-height' | 'page-fit' | 'custom';

const PDFReader: React.FC<PDFReaderProps> = ({
  pdfUrl,
  enableUrlParams = true,
  initialPage = 1,
  initialScale = 1.0,
  showToolbar = true,
  toolbarVisible = true,
  className,
  onDocumentLoad,
  onPageChange,
  onScaleChange,
}) => {
  const [file, setFile] = useState<File | string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(initialPage);
  const [scale, setScale] = useState<number>(initialScale);
  const [fitMode, setFitMode] = useState<FitMode>('auto');
  const [loading, setLoading] = useState<boolean>(false);
  const [isToolbarVisible, setIsToolbarVisible] = useState<boolean>(toolbarVisible);
  const [pageInput, setPageInput] = useState<string>(initialPage.toString());
  const fileInputRef = useRef<HTMLInputElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);

  // 初始化PDF文件
  useEffect(() => {
    let pdfSource = pdfUrl;
    
    // 如果启用URL参数且没有传入pdfUrl，则尝试从URL参数获取
    if (enableUrlParams && !pdfSource) {
      pdfSource = getPdfUrlFromParams();
    }
    
    if (pdfSource && isValidPdfUrl(pdfSource)) {
      setFile(pdfSource);
      setFileName(getFileNameFromPath(pdfSource));
    }
  }, [pdfUrl, enableUrlParams]);

  // 页面变更回调
  useEffect(() => {
    onPageChange?.(pageNumber);
  }, [pageNumber, onPageChange]);

  // 缩放变更回调
  useEffect(() => {
    onScaleChange?.(scale);
  }, [scale, onScaleChange]);

  const onFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = event.target;
    if (files && files.length > 0) {
      const file = files[0];
      setFile(file);
      setFileName(file.name);
      setPageNumber(1);
      setPageInput('1');
    }
  }, []);

  const onDocumentLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setLoading(false);
    onDocumentLoad?.(numPages);
  }, [onDocumentLoad]);

  const onDocumentLoadStart = useCallback(() => {
    setLoading(true);
  }, []);

  const onLoadError = useCallback((error: Error) => {
    console.error('PDF加载错误:', error);
    setLoading(false);
  }, []);

  const goToPrevPage = useCallback(() => {
    const newPage = Math.max(pageNumber - 1, 1);
    setPageNumber(newPage);
    setPageInput(newPage.toString());
  }, [pageNumber]);

  const goToNextPage = useCallback(() => {
    const newPage = Math.min(pageNumber + 1, numPages);
    setPageNumber(newPage);
    setPageInput(newPage.toString());
  }, [pageNumber, numPages]);

  const handlePageInputChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setPageInput(event.target.value);
  }, []);

  const handlePageInputSubmit = useCallback(() => {
    const page = parseInt(pageInput, 10);
    if (!isNaN(page) && page >= 1 && page <= numPages) {
      setPageNumber(page);
    } else {
      setPageInput(pageNumber.toString());
    }
  }, [pageInput, numPages, pageNumber]);

  const handlePageInputKeyDown = useCallback((event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handlePageInputSubmit();
    }
  }, [handlePageInputSubmit]);

  const zoomIn = useCallback(() => {
    const newScale = Math.min(scale + 0.25, 5.0);
    setScale(newScale);
    setFitMode('custom');
  }, [scale]);

  const zoomOut = useCallback(() => {
    const newScale = Math.max(scale - 0.25, 0.25);
    setScale(newScale);
    setFitMode('custom');
  }, [scale]);

  const handleFitModeChange = useCallback((mode: FitMode) => {
    setFitMode(mode);
    switch (mode) {
      case 'auto':
        setScale(1.0);
        break;
      case 'page-width':
        // This would need to be calculated based on container width
        setScale(1.2);
        break;
      case 'page-height':
        // This would need to be calculated based on container height
        setScale(0.8);
        break;
      case 'page-fit':
        setScale(0.9);
        break;
    }
  }, []);

  const openFile = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const downloadFile = useCallback(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, [file, fileName]);

  const printFile = useCallback(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      const printWindow = window.open(url);
      if (printWindow) {
        printWindow.onload = () => {
          printWindow.print();
        };
      }
    }
  }, [file]);

  const toggleToolbar = useCallback(() => {
    setIsToolbarVisible(prev => !prev);
  }, []);

  return (
    <div className={`pdf-reader ${className || ''}`}>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={onFileChange}
        className="file-input-hidden"
      />
      
      {showToolbar && (
        <PDFToolbar
          isVisible={isToolbarVisible}
          file={file}
          fileName={fileName}
          pageNumber={pageNumber}
          numPages={numPages}
          scale={scale}
          fitMode={fitMode}
          pageInput={pageInput}
          onOpenFile={openFile}
          onDownload={downloadFile}
          onPrint={printFile}
          onPrevPage={goToPrevPage}
          onNextPage={goToNextPage}
          onPageInputChange={(value) => setPageInput(value)}
          onPageInputSubmit={handlePageInputSubmit}
          onPageInputKeyDown={handlePageInputKeyDown}
          onZoomIn={zoomIn}
          onZoomOut={zoomOut}
          onFitModeChange={handleFitModeChange}
          onToggleToolbar={toggleToolbar}
        />
      )}
      
      <PDFViewer
        file={file}
        pageNumber={pageNumber}
        scale={scale}
        loading={loading}
        isToolbarVisible={isToolbarVisible}
        onLoadStart={onDocumentLoadStart}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={onLoadError}
        onToggleToolbar={toggleToolbar}
        onOpenFile={openFile}
      />
    </div>
  );
};

export default PDFReader;
