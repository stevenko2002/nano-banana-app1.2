import React from 'react';
import type { HistoryEntry } from '../types';

interface HistoryItemProps {
    entry: HistoryEntry;
    onLoad: (entry: HistoryEntry) => void;
    onImageClick: (imageUrl: string, imageName: string) => void;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ entry, onLoad, onImageClick }) => {
    return (
        <div className="bg-gray-700 p-4 rounded-lg flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 items-start sm:items-center hover:bg-gray-600 transition-colors">
            <button
                onClick={() => onImageClick(entry.editedImage, `history-edit-${entry.id}.png`)}
                className="relative block group shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-700 focus:ring-yellow-400 rounded-md"
                aria-label="View and save this edited image"
            >
                <img src={entry.editedImage} alt="Edited thumbnail" className="w-24 h-24 object-cover rounded-md" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg>
                </div>
            </button>
            <div className="flex-grow">
                <p className="text-sm text-gray-300 italic line-clamp-2">"{entry.prompt}"</p>
                {entry.apiResponseText && <p className="text-xs text-gray-400 mt-2 line-clamp-1">Response: {entry.apiResponseText}</p>}
            </div>
            <button
                onClick={() => onLoad(entry)}
                className="w-full sm:w-auto shrink-0 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold text-sm py-2 px-4 rounded-lg transition-colors"
                aria-label={`Revisit edit for prompt: ${entry.prompt}`}
            >
                Revisit
            </button>
        </div>
    );
};

interface HistoryProps {
    history: HistoryEntry[];
    onLoad: (entry: HistoryEntry) => void;
    onImageClick: (imageUrl: string, imageName: string) => void;
}

export const History: React.FC<HistoryProps> = ({ history, onLoad, onImageClick }) => {
    if (history.length === 0) {
        return null;
    }

    return (
        <section className="w-full max-w-7xl mt-12">
            <h2 className="text-3xl font-bold text-yellow-300 mb-6 text-center lg:text-left">Edit History</h2>
            <div className="space-y-4">
                {history.map(entry => (
                    <HistoryItem key={entry.id} entry={entry} onLoad={onLoad} onImageClick={onImageClick} />
                ))}
            </div>
        </section>
    );
};