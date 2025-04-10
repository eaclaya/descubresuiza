
import React, { useState, useEffect } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc: string;
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallbackSrc,
  className,
  ...props
}) => {
  const [imageSrc, setImageSrc] = useState<string | undefined>(src);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setImageSrc(src);
    setLoading(true);
    setError(false);
  }, [src]);

  // Add cache busting parameter to force image reload
  const imageUrl = imageSrc ? `${imageSrc}?v=${Date.now()}` : fallbackSrc;

  const handleError = () => {
    if (!error) {
      setError(true);
      setImageSrc(fallbackSrc);
    }
    setLoading(false);
  };

  const handleLoad = () => {
    setLoading(false);
  };

  return (
    <>
      <img
        src={imageUrl}
        alt={alt || "Image"}
        onError={handleError}
        onLoad={handleLoad}
        className={`${className || ""} ${loading ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}
        {...props}
      />
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-red-600 rounded-full animate-spin"></div>
        </div>
      )}
    </>
  );
};

export default ImageWithFallback;
