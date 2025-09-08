import React, { useState } from 'react';

interface ErrorMessageProps {
  message: string;
  details?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, details }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!details) return;
    navigator.clipboard.writeText(details).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500); // Reset message after 2.5 seconds
    }).catch(err => {
        console.error('Failed to copy error details:', err);
    });
  };

  return (
    <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg mt-4 flex flex-col sm:flex-row sm:items-start space-y-3 sm:space-y-0 sm:space-x-4">
      <div className="shrink-0 pt-1">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <div className="flex-grow">
        <p className="font-semibold">{message}</p>
        {details && (
          <button
            onClick={handleCopy}
            className="mt-2 text-xs bg-red-800 hover:bg-red-700 text-red-200 font-mono py-1 px-2 rounded-md transition-colors"
          >
            {copied ? 'Copied to Clipboard!' : 'Copy Details'}
          </button>
        )}
      </div>
    </div>
  );
};