
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      >
        <img 
          src="/lovable-uploads/2b6c044e-f03d-4723-9d79-abbacd2da1b0.png" 
          alt="Descubre Suiza Logo" 
          className="h-10 w-auto"
        />
      </motion.div>
    </Link>
  );
};

export default Logo;
