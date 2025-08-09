import React from 'react';

interface WelcomeScreenProps {
  onOpenFile: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onOpenFile }) => {
  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <svg viewBox="0 0 24 24" width="64" height="64" className="welcome-icon">
          <path fill="currentColor" d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
        </svg>
        <h2>PDF 阅读器</h2>
        <p>选择或拖拽 PDF 文件到此处开始阅读</p>
        <button className="open-file-btn" onClick={onOpenFile}>
          选择 PDF 文件
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
