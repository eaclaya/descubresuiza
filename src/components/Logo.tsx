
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
          src="/lovable-uploads/071af0a1-0e47-49c0-93a1-7e8f09842d70.png" 
          alt="Descubre Suiza Logo" 
          className="h-10 w-auto"
        />
      </motion.div>
    </Link>
  );
};

export default Logo;
