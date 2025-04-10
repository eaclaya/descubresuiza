
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ImageWithFallback from "../ImageWithFallback";

const HeaderLogo = () => {
  return (
    <Link to="/" className="flex-shrink-0" aria-label="Descubre Suiza - Página principal">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      >
        <ImageWithFallback 
          src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
          alt="Logo Descubre Suiza" 
          className="h-14 w-auto"
          fallbackSrc="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png"
        />
      </motion.div>
    </Link>
  );
};

export default HeaderLogo;
