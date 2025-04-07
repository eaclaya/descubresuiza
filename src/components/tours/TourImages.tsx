
import { TourImagesProps } from "./types";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const TourImages = ({ images, title = "Tour" }: TourImagesProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {images.map((image, index) => (
        <div key={index} className="group overflow-hidden rounded-lg border shadow-sm">
          <AspectRatio ratio={16 / 9}>
            <img
              src={image}
              alt={`${title} - Imagen ${index + 1}`}
              className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            />
          </AspectRatio>
        </div>
      ))}
    </div>
  );
};

export default TourImages;
