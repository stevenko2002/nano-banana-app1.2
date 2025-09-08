
import React, { useState, useEffect } from 'react';

interface ImageModalProps {
  isOpen: boolean;
  imageUrl: string;
  imageName: string;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ isOpen, imageUrl, imageName, onClose }) => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    // Reset scale when image changes
    setScale(1);
    
    // Handle keyboard events
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, imageUrl, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSave = () => {
    const randomString = Math.random().toString(36).substring(2, 10);
    const lastDotIndex = imageName.lastIndexOf('.');
    
    let newImageName: string;
    if (lastDotIndex !== -1) {
      const baseName = imageName.substring(0, lastDotIndex);
      const extension = imageName.substring(lastDotIndex); // includes the dot
      newImageName = `${baseName}-${randomString}${extension}`;
    } else {
      newImageName = `${imageName}-${randomString}`;
    }

    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = newImageName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const zoomIn = () => setScale(s => Math.min(s * 1.2, 5)); // Max zoom 5x
  const zoomOut = () => setScale(s => Math.max(s / 1.2, 0.2)); // Min zoom 0.2x
  const resetZoom = () => setScale(1);

  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="image-modal-title"
    >
      <div className="absolute top-4 right-4 flex space-x-2 z-20">
        <button onClick={handleSave} className="bg-yellow-500 text-gray-900 p-2 rounded-full hover:bg-yellow-600 transition-colors" aria-label="Save Image">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
        </button>
        <button onClick={onClose} className="bg-gray-700 text-white p-2 rounded-full hover:bg-gray-600 transition-colors" aria-label="Close">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-700/80 p-2 rounded-full flex items-center space-x-2 z-20">
          <button onClick={zoomOut} className="p-2 text-white hover:text-yellow-300" aria-label="Zoom out"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" /></svg></button>
          <button onClick={resetZoom} className="p-2 text-white hover:text-yellow-300" aria-label="Reset zoom"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.899 2.186l-1.42-1.42a1 1 0 011.415-1.414l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.415-1.414l1.42-1.42A5.002 5.002 0 005 9V11a1 1 0 11-2 0V3a1 1 0 011-1z" clipRule="evenodd" /></svg></button>
          <button onClick={zoomIn} className="p-2 text-white hover:text-yellow-300" aria-label="Zoom in"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg></button>
      </div>

      <div className="w-full h-full flex items-center justify-center overflow-auto" onClick={(e) => e.stopPropagation()}>
        <img
          src={imageUrl}
          alt={imageName}
          className="max-w-none max-h-none transition-transform duration-200"
          style={{ transform: `scale(${scale})` }}
        />
      </div>
      <h2 id="image-modal-title" className="sr-only">Image Viewer: {imageName}</h2>
    </div>
  );
};
