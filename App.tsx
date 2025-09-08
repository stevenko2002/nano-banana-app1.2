import React, { useState, useCallback } from 'react';
import { editImageWithPrompt } from './services/geminiService';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptInput } from './components/PromptInput';
import { Button } from './components/Button';
import { Loader } from './components/Loader';
import { ImageDisplay } from './components/ImageDisplay';
import { fileToBase64 } from './utils/fileUtils';
import { History } from './components/History';
import { ImageModal } from './components/ImageModal';
import { ErrorMessage } from './components/ErrorMessage';
import type { HistoryEntry } from './types';

interface ErrorState {
  message: string;
  details?: string;
}

const App: React.FC = () => {
  const [originalImages, setOriginalImages] = useState<(File | null)[]>([null, null, null]);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorState | null>(null);
  const [apiResponseText, setApiResponseText] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [modalState, setModalState] = useState({ isOpen: false, imageUrl: '', imageName: '' });
  
  const handleImageUpload = (file: File, index: number) => {
    setOriginalImages(prev => {
      const newImages = [...prev];
      newImages[index] = file;
      return newImages;
    });
    setEditedImage(null);
    setApiResponseText(null);
    setError(null);
  };

  const handleImageRemove = (index: number) => {
    setOriginalImages(prev => {
        const newImages = [...prev];
        newImages[index] = null;
        return newImages;
    });
  };

  const handleGenerate = useCallback(async () => {
    const uploadedImages = originalImages.filter((f): f is File => f !== null);
    if (uploadedImages.length === 0 || !prompt) {
      setError({ message: 'Please upload at least one image and provide a prompt.' });
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);
    setApiResponseText(null);

    try {
      const imagePromises = uploadedImages.map(file => 
        fileToBase64(file).then(base64Data => ({ base64Data, mimeType: file.type }))
      );
      
      const imagePayloads = await Promise.all(imagePromises);
      
      const result = await editImageWithPrompt(imagePayloads, prompt);
      
      const newEditedImage = result.newImageBase64 ? `data:image/png;base64,${result.newImageBase64}` : null;

      if (newEditedImage) {
        setEditedImage(newEditedImage);
        const newEntry: HistoryEntry = {
          id: new Date().toISOString(),
          originalImages: [...originalImages],
          prompt: prompt,
          editedImage: newEditedImage,
          apiResponseText: result.text,
        };
        setHistory(prev => [newEntry, ...prev].slice(0, 10));
      } else {
         setError({ 
          message: "The model did not return an image. This can happen if the request was refused or could not be fulfilled.",
          details: "The API response did not contain image data." 
        });
      }
      
      if(result.text) {
        setApiResponseText(result.text);
      }

    } catch (err) {
      console.error(err);
      const errorDetails = err instanceof Error ? err.message : 'An unknown error occurred.';
      let userMessage = 'An unexpected error occurred while generating the image. Please try again.';

      if (errorDetails.toLowerCase().includes('safety')) {
        userMessage = 'Your request could not be processed due to safety policies. Please adjust your prompt or image.';
      } else if (errorDetails.toLowerCase().includes('400') || errorDetails.toLowerCase().includes('invalid')) {
        userMessage = 'There seems to be an issue with the prompt or image provided. Please review and try again.';
      } else if (errorDetails.toLowerCase().includes('500') || errorDetails.toLowerCase().includes('internal')) {
        userMessage = 'The AI service is currently unavailable. Please try again in a few moments.';
      }

      setError({ message: userMessage, details: errorDetails });
    } finally {
      setIsLoading(false);
    }
  }, [originalImages, prompt]);

  const handleLoadFromHistory = (entry: HistoryEntry) => {
    setOriginalImages(entry.originalImages);
    setPrompt(entry.prompt);
    setEditedImage(entry.editedImage);
    setApiResponseText(entry.apiResponseText);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModal = (imageUrl: string, imageName: string) => {
    setModalState({ isOpen: true, imageUrl, imageName });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, imageUrl: '', imageName: '' });
  };
  
  const hasUploadedImage = originalImages.some(img => img !== null);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <Header />
      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Control Panel */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col space-y-6 h-fit">
          <h2 className="text-2xl font-bold text-yellow-300">1. Upload Your Images (1-3)</h2>
          <ImageUploader 
            images={originalImages}
            onImageUpload={handleImageUpload}
            onImageRemove={handleImageRemove}
            onImageClick={handleOpenModal} 
          />
          
          <h2 className="text-2xl font-bold text-yellow-300">2. Describe Your Edit</h2>
          <PromptInput value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          
          <Button onClick={handleGenerate} disabled={isLoading || !hasUploadedImage || !prompt}>
            {isLoading ? <Loader /> : '✨ Generate'}
          </Button>
          
          {error && <ErrorMessage message={error.message} details={error.details} />}
        </div>
        
        {/* Display Area */}
        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col">
            <ImageDisplay 
              editedImage={editedImage} 
              isLoading={isLoading} 
              onImageClick={handleOpenModal}
            />
             {apiResponseText && (
              <div className="mt-6 bg-gray-700 p-4 rounded-lg">
                <h3 className="font-semibold text-lg text-yellow-300 mb-2">Model's Response:</h3>
                <p className="text-gray-300 italic">{apiResponseText}</p>
              </div>
            )}
        </div>
      </main>

      <History 
        history={history} 
        onLoad={handleLoadFromHistory} 
        onImageClick={handleOpenModal}
      />
      
      <ImageModal 
        isOpen={modalState.isOpen}
        imageUrl={modalState.imageUrl}
        imageName={modalState.imageName}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default App;