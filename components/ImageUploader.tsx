import React, { useRef, useState, useEffect } from 'react';

interface UploadSlotProps {
  index: number;
  imageFile: File | null;
  onImageUpload: (file: File, index: number) => void;
  onImageRemove: (index: number) => void;
  onImageClick: (imageUrl: string, imageName: string) => void;
}

const UploadSlot: React.FC<UploadSlotProps> = ({ index, imageFile, onImageUpload, onImageRemove, onImageClick }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [imageFile]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file, index);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file, index);
    }
  };
  
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragOver(true); };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); setIsDragOver(false); };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => { e.preventDefault(); e.stopPropagation(); };
  
  const baseDropzoneClasses = "relative border-2 border-dashed border-gray-600 rounded-lg p-4 text-center cursor-pointer hover:border-yellow-400 transition-all duration-200 flex flex-col items-center justify-center aspect-square";
  const dragOverClasses = isDragOver ? "border-yellow-400 bg-gray-700/50 scale-105" : "";

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-300 mb-2 text-center">Image {index + 1}</h3>
      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/png, image/jpeg, image/webp" />
      <div 
        className={`${baseDropzoneClasses} ${dragOverClasses}`}
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop} onDragOver={handleDragOver} onDragEnter={handleDragEnter} onDragLeave={handleDragLeave}
      >
        {previewUrl && imageFile ? (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); onImageClick(previewUrl, imageFile.name); }}
              className="absolute inset-0 block group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-yellow-400 rounded-md"
              aria-label={`View and save Image ${index + 1}`}
            >
              <img src={previewUrl} alt={`Preview ${index + 1}`} className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
              </div>
            </button>
            <button 
                onClick={(e) => { e.stopPropagation(); onImageRemove(index); }}
                className="absolute top-1 right-1 bg-red-600/80 hover:bg-red-500 text-white rounded-full p-1 z-10"
                aria-label={`Remove Image ${index + 1}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400 pointer-events-none">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <p className="text-sm">Click or Drop</p>
          </div>
        )}
      </div>
    </div>
  );
};

interface ImageUploaderProps {
  images: (File | null)[];
  onImageUpload: (file: File, index: number) => void;
  onImageRemove: (index: number) => void;
  onImageClick: (imageUrl: string, imageName: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ images, onImageUpload, onImageRemove, onImageClick }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <UploadSlot
          key={index}
          index={index}
          imageFile={image}
          onImageUpload={onImageUpload}
          onImageRemove={onImageRemove}
          onImageClick={onImageClick}
        />
      ))}
    </div>
  );
};