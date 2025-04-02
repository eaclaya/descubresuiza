
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <motion.div 
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        className="text-red-600"
      >
        <img 
          src="/lovable-uploads/0db22e42-9034-4237-a8ea-53a451aa9785.png" 
          alt="Descubre Suiza Logo" 
          className="h-10 w-auto"
        />
      </motion.div>
      <span className="text-xl font-bold ml-2 hidden sm:block">DescubreSuiza</span>
    </Link>
  );
};

export default Logo;
