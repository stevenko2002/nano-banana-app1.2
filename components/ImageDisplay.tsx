import React from 'react';

interface ImageDisplayProps {
  editedImage: string | null;
  isLoading: boolean;
  onImageClick: (imageUrl: string, imageName: string) => void;
}

const Placeholder: React.FC<{title: string}> = ({ title }) => (
    <div className="w-full aspect-square bg-gray-700 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-600">
         <svg xmlns="http://www.w.w3.org/2000/svg" className="h-16 w-16 text-gray-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
         </svg>
        <span className="text-gray-400 font-semibold">{title}</span>
    </div>
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ editedImage, isLoading, onImageClick }) => {

    const imageButtonStyles = "relative w-full rounded-lg shadow-lg overflow-hidden block group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-yellow-400";
    const imageStyles = "w-full object-contain aspect-square transition-transform duration-300 group-hover:scale-105";

    return (
        <div className="flex flex-col items-center">
            <h3 className="text-xl font-bold mb-3 text-center text-gray-300">Result</h3>
            <div className="relative w-full max-w-md mx-auto aspect-square">
                {isLoading && (
                    <div className="absolute inset-0 bg-gray-700/80 rounded-lg flex flex-col items-center justify-center z-10 animate-pulse">
                       <svg className="animate-spin h-10 w-10 text-yellow-400 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                       </svg>
                       <p className="text-yellow-300 font-semibold">Editing in progress...</p>
                    </div>
                )}
                {editedImage ? 
                    <button onClick={() => onImageClick(editedImage, 'edited.png')} className={imageButtonStyles} aria-label="View and save edited image">
                        <img src={editedImage} alt="Edited" className={imageStyles} />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                        </div>
                    </button>
                    :
                    <Placeholder title="Edited Image" />
                }
            </div>
        </div>
    );
};