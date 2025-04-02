
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <div className="text-red-600">
        <svg 
          width="40" 
          height="32" 
          viewBox="0 0 40 32" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M30 0L40 20L30 32H20L30 20L20 8H30Z" 
            fill="currentColor"
          />
          <path 
            d="M20 8L10 20L20 32H10L0 20L10 8H20Z" 
            fill="currentColor" 
            fillOpacity="0.8"
          />
        </svg>
      </div>
      <span className="text-xl font-bold ml-2 hidden sm:block">DescubreSuiza</span>
    </Link>
  );
};

export default Logo;
