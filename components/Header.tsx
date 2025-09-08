
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center w-full">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500">
        Nano Banana 🍌 Image Editor
      </h1>
      <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
        Upload an image, describe your desired changes, and let AI bring your vision to life.
      </p>
    </header>
  );
};
