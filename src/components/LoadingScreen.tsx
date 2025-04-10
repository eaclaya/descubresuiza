
import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-8">
      <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <h2 className="text-xl font-semibold text-gray-800">Cargando...</h2>
      <p className="text-gray-600 mt-2">Estamos preparando la información del tour para ti</p>
    </div>
  );
};

export default LoadingScreen;
