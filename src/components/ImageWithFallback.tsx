
import { useState, useEffect } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  width?: string | number;
  height?: string | number;
  onLoad?: () => void;
  onError?: () => void;
}

const ImageWithFallback = ({
  src,
  alt,
  fallbackSrc = "/placeholder.svg",
  className = "",
  width,
  height,
  onLoad,
  onError,
}: ImageWithFallbackProps) => {
  const [imgSrc, setImgSrc] = useState<string>(src);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Reset state when src changes
    if (src) {
      setImgSrc(src);
      setHasError(false);
      setIsLoading(true);
    }
  }, [src]);

  const handleImageLoad = () => {
    setIsLoading(false);
    if (onLoad) onLoad();
  };

  const handleImageError = () => {
    if (!hasError && imgSrc !== fallbackSrc) {
      console.warn(`Error loading image: ${imgSrc}, falling back to: ${fallbackSrc}`);
      setImgSrc(fallbackSrc);
      setHasError(true);
      if (onError) onError();
    } else if (hasError) {
      console.error(`Even fallback image failed to load: ${fallbackSrc}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {isLoading && (
        <div 
          className="absolute inset-0 flex items-center justify-center bg-gray-100"
          style={{ width: width, height: height }}
        >
          <div className="animate-spin h-6 w-6 border-3 border-red-600 rounded-full border-t-transparent"></div>
        </div>
      )}
      <img
        src={imgSrc}
        alt={alt}
        className={`${className} transition-all duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        width={width}
        height={height}
        onLoad={handleImageLoad}
        onError={handleImageError}
        loading="lazy"
      />
    </div>
  );
};

export default ImageWithFallback;
