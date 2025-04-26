
import React from "react";
import TourImages from "@/components/tours/TourImages";

interface ImageGalleryProps {
  images: string[];
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images }) => {
  return <TourImages images={images} title="Tour Imagen Galería" />;
};

export default ImageGallery;
