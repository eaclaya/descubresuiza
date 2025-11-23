
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      >
        <ImageWithFallback 
          src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
          alt="Descubre Suiza Logo" 
          className="h-10 w-auto"
          fallbackSrc="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png"
        />
      </motion.div>
    </Link>
  );
};

export default Logo;
