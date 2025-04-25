
import React, { useState } from 'react';

interface ImageGalleryProps {
  images: string[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  // If no images are provided, use a placeholder
  const displayImages = images.length > 0 ? images : ['/placeholder.svg'];

  return (
    <div className="space-y-2">
      <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-video">
        <img
          src={displayImages[selectedImage]}
          alt={`Imagen principal ${selectedImage + 1}`}
          className="w-full h-full object-cover"
        />
      </div>
      
      {displayImages.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {displayImages.map((image, index) => (
            <div
              key={index}
              className={`cursor-pointer rounded-md overflow-hidden aspect-square ${
                selectedImage === index ? 'ring-2 ring-red-600' : 'opacity-80 hover:opacity-100'
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image}
                alt={`Miniatura ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
